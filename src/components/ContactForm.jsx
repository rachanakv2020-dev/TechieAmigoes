import { useState } from 'react';
import Icon from './Icon';

export default function ContactForm({ services }) {
  const [status, setStatus] = useState('');
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!data.name.trim() || !data.details.trim()) {
      setStatus('Please add your name and a project description.');
      return;
    }
    setBusy(true);
    setStatus('');
    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;
    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw Error();
        setStatus('Your enquiry has been submitted. We aim to reply within 1 business day.');
        form.reset();
      } catch {
        setStatus('Your enquiry could not be sent. Try again or email hello@techieamigoes.com directly.');
      } finally {
        setBusy(false);
      }
      return;
    }
    const subject = 'Project enquiry from ' + data.name.trim();
    const body = Object.entries(data)
      .filter(([, v]) => String(v).trim() !== '')
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n\n');
    setDraft({
      mail: `mailto:hello@techieamigoes.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=hello%40techieamigoes.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    });
    setStatus('Your draft is ready. Choose an email app below, review the message, and press Send there. Nothing has been sent yet.');
    setBusy(false);
  }

  return (
    <form
      className="project-form"
      onSubmit={submit}
      onInvalid={() => setStatus('Please complete required fields and use a valid email address.')}
      onInput={() => {
        setDraft(null);
        setStatus('');
      }}
    >
      <div className="form-row">
        <label>
          Your name <span>*</span>
          <input name="name" required autoComplete="name" maxLength={100} placeholder="Your name" />
        </label>
        <label>
          Email address <span>*</span>
          <input name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@business.com" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Business name <small>(optional)</small>
          <input name="business" autoComplete="organization" maxLength={150} placeholder="Your business or brand" />
        </label>
        <label>
          Target timeline <small>(optional)</small>
          <select name="timeline" defaultValue="">
            <option value="">Flexible / Exploring</option>
            <option>Within 1 month</option>
            <option>1–3 months</option>
            <option>3+ months</option>
          </select>
        </label>
      </div>
      <div className="form-row">
        <label>
          Service required <span>*</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s.slug}>{s.short}</option>
            ))}
            <option>Help me decide</option>
          </select>
        </label>
        <label>
          Project budget <small>(optional)</small>
          <select name="budget" defaultValue="">
            <option value="">Still to discuss</option>
            <option>₹15k–30k</option>
            <option>₹30k–75k</option>
            <option>₹75k+</option>
          </select>
        </label>
      </div>
      <label>
        Tell us about your project <span>*</span>
        <textarea
          name="details"
          required
          rows={5}
          maxLength={2500}
          placeholder="What are you building, who is it for, and what does success look like?"
        />
      </label>
      <p className="form-help">
        {import.meta.env.VITE_ENQUIRY_ENDPOINT
          ? 'Your details will be sent directly to our enquiry service. We aim to reply within 1 business day.'
          : 'Takes ~2 minutes. This form prepares a pre-filled email draft so you can review and send it from your email app.'}{' '}
        See our <a href="/privacy">Privacy Policy</a>.
      </p>
      <button className="button" disabled={busy} type="submit">
        {busy ? 'Preparing…' : import.meta.env.VITE_ENQUIRY_ENDPOINT ? 'Send Project Enquiry' : 'Prepare Project Enquiry'}
        <Icon name={busy ? 'loading' : 'arrow-up-right'} size={17} className={busy ? 'spin' : ''} />
      </button>
      <p role="status" className="form-status">{status}</p>
      {draft && (
        <div className="draft-actions">
          <a className="text-link" href={draft.mail}>
            Open email app <Icon name="arrow-up-right" size={16} />
          </a>
          <a className="text-link" href={draft.gmail} target="_blank" rel="noopener noreferrer">
            Open Gmail <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
      )}
    </form>
  );
}
