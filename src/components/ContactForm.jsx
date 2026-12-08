import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildMailto(values) {
  const subject = values.name
    ? `Project enquiry from ${values.name.trim()}`
    : 'Project enquiry';
  const lines = [
    values.name && `Name: ${values.name.trim()}`,
    values.email && `Email: ${values.email.trim()}`,
    values.business && `Company: ${values.business.trim()}`,
    values.service && `Project type: ${values.service}`,
    values.budget && `Budget: ${values.budget}`,
    values.timeline && `Timeline: ${values.timeline}`,
    values.details && `\nProject brief:\n${values.details.trim()}`,
  ].filter(Boolean);
  const body = lines.length
    ? lines.join('\n')
    : 'Hi Techie Amigoes,\n\nI would like to discuss a project:\n- Project type:\n- Goal:\n- Rough timeline:\n';
  return `mailto:hello@techieamigoes.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm({ services, initialServiceSlug = '' }) {
  const matched = services.find((s) => s.slug === initialServiceSlug);
  const [values, setValues] = useState({
    name: '',
    email: '',
    business: '',
    service: matched ? matched.chipLabel : '',
    budget: '',
    timeline: '',
    details: '',
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null); // { type: 'success' | 'error', message: string }
  const summaryRef = useRef(null);

  useEffect(() => {
    if (matched) {
      setValues((prev) => ({ ...prev, service: matched.chipLabel }));
    }
  }, [matched]);

  function validate(nextValues = values) {
    const next = {};
    if (!nextValues.name.trim()) next.name = 'Please enter your name.';
    if (!nextValues.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_RE.test(nextValues.email.trim())) {
      next.email = 'Please enter a valid email address (for example, you@company.com).';
    }
    if (!nextValues.service) next.service = 'Please select a project type.';
    if (!nextValues.details.trim()) {
      next.details = 'Please share a brief summary of what you want to build.';
    } else if (nextValues.details.trim().length < 10) {
      next.details = 'Please add a little more detail (at least 10 characters).';
    }
    return next;
  }

  function updateField(field, value) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (errors[field]) {
      const nextErrors = { ...errors };
      const checked = validate(nextValues);
      if (checked[field]) nextErrors[field] = checked[field];
      else delete nextErrors[field];
      setErrors(nextErrors);
    }
    if (result?.type === 'error') setResult(null);
  }

  async function sendSubmission(payload) {
    setBusy(true);
    setResult(null);
    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/contact';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(json.error || 'Could not send your enquiry right now.');
      }
      setResult({
        type: 'success',
        message: "Thanks — we've received your brief. We'll reply within 1 business day.",
      });
      setValues({
        name: '',
        email: '',
        business: '',
        service: '',
        budget: '',
        timeline: '',
        details: '',
      });
      setErrors({});
    } catch (err) {
      setResult({
        type: 'error',
        message:
          err?.message ||
          'Your enquiry could not be sent right now. Please retry or email hello@techieamigoes.com directly.',
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult(null);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    await sendSubmission(values);
  }

  const errorEntries = Object.entries(errors);
  const mailtoHref = buildMailto(values);

  if (result?.type === 'success') {
    return (
      <div className="project-form form-success-panel" role="status" aria-live="polite">
        <div className="form-success-icon" aria-hidden="true">
          <Icon name="check" size={24} />
        </div>
        <h3>Enquiry received</h3>
        <p>{result.message}</p>
        <p className="form-help">
          Need to add another file or detail? Reply directly or email{' '}
          <a href={mailtoHref}>hello@techieamigoes.com</a>.
        </p>
        <button
          type="button"
          className="button secondary"
          onClick={() => setResult(null)}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="project-form" onSubmit={handleSubmit} noValidate aria-busy={busy}>
      {errorEntries.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="form-error-summary"
        >
          <strong>Please fix {errorEntries.length} {errorEntries.length === 1 ? 'field' : 'fields'} before submitting:</strong>
          <ul>
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <a href={`#contact-${field}`}>{msg}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            maxLength={100}
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && (
            <p id="contact-name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email && (
            <p id="contact-email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-business">
          Company <small>(optional)</small>
        </label>
        <input
          id="contact-business"
          name="business"
          autoComplete="organization"
          maxLength={150}
          placeholder="Your company or brand"
          value={values.business}
          onChange={(e) => updateField('business', e.target.value)}
        />
      </div>

      <fieldset className="form-field form-chips-fieldset" aria-describedby={errors.service ? 'contact-service-error' : undefined}>
        <legend id="contact-service">
          Project type <span aria-hidden="true">*</span>
        </legend>
        <div className="chip-group" role="radiogroup" aria-labelledby="contact-service">
          {services.map((s) => {
            const active = values.service === s.chipLabel;
            return (
              <button
                key={s.slug}
                type="button"
                role="radio"
                aria-checked={active}
                className={'chip-button' + (active ? ' is-selected' : '')}
                onClick={() => updateField('service', s.chipLabel)}
              >
                {s.chipLabel}
              </button>
            );
          })}
        </div>
        {errors.service && (
          <p id="contact-service-error" className="field-error">
            {errors.service}
          </p>
        )}
      </fieldset>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-budget">
            Budget range <small>(optional)</small>
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={(e) => updateField('budget', e.target.value)}
          >
            <option value="">Still to discuss</option>
            <option value="₹15k–30k / $300–600">₹15k–30k / $300–600</option>
            <option value="₹30k–75k / $600–1,500">₹30k–75k / $600–1,500</option>
            <option value="₹75k+ / $1,500+">₹75k+ / $1,500+</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="contact-timeline">
            Timeline <small>(optional)</small>
          </label>
          <select
            id="contact-timeline"
            name="timeline"
            value={values.timeline}
            onChange={(e) => updateField('timeline', e.target.value)}
          >
            <option value="">Flexible / Exploring</option>
            <option value="Within 1 month">Within 1 month</option>
            <option value="1–3 months">1–3 months</option>
            <option value="3+ months">3+ months</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-details">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-details"
          name="details"
          required
          rows={5}
          maxLength={2500}
          placeholder="What are you building, who is it for, and what does success look like?"
          value={values.details}
          onChange={(e) => updateField('details', e.target.value)}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? 'contact-details-error' : undefined}
        />
        {errors.details && (
          <p id="contact-details-error" className="field-error">
            {errors.details}
          </p>
        )}
      </div>

      <p className="form-help">
        Takes ~2 minutes · No obligation · See our <a href="/privacy">Privacy policy</a>.
      </p>

      <div className="form-actions">
        <button className="button primary" disabled={busy} type="submit">
          {busy ? 'Sending enquiry…' : 'Send project enquiry'}
          <Icon name={busy ? 'loading' : 'arrow-up-right'} size={17} className={busy ? 'spin' : ''} />
        </button>
        <a className="text-link" href={mailtoHref}>
          or email hello@techieamigoes.com <Icon name="arrow-up-right" size={16} />
        </a>
      </div>

      {result?.type === 'error' && (
        <div role="alert" className="form-error-banner">
          <p>{result.message}</p>
          <div className="form-error-actions">
            <button
              type="button"
              className="button secondary small"
              onClick={() => sendSubmission(values)}
            >
              Retry sending
            </button>
            <a className="text-link" href={mailtoHref}>
              Open pre-filled email draft <Icon name="arrow-up-right" size={15} />
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
