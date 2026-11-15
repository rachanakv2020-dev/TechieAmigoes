import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [gmailLink, setGmailLink] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get('name').trim() || !data.get('details').trim()) {
      setStatus('Please add your name and a few project details.');
      return;
    }
    const subject = 'Website idea from ' + data.get('name').trim();
    const body = `Name: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}\n\nProject idea:\n${data.get('details').trim()}`;
    const recipient = 'techieamigoes@gmail.com';
    setGmailLink(`https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setStatus('Your email app should open with your idea filled in. Review the message and press Send there. If it does not open, use Gmail below or email us directly.');
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <form id="project-form" className="project-form" onSubmit={handleSubmit}
    onInvalid={() => setStatus('Please complete the required fields and enter a valid email address.')}
    onInput={() => { setStatus(''); setGmailLink(''); }}>
    <label htmlFor="name">Your name</label>
    <input id="name" name="name" autoComplete="name" required maxLength={100} />

    <label htmlFor="email">Email address</label>
    <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />

    <label htmlFor="details">What would you like to build?</label>
    <textarea id="details" name="details" rows={5} placeholder="Tell us about your idea, who it is for, and what you want to achieve." required maxLength={1500} />

    <p className="muted" id="email-help">This opens a draft in your email app. You review and send it from there.</p>
    <button className="button" type="submit" aria-describedby="email-help">Share your idea by email ↗</button>
    <p className="form-status" role="status">{status}</p>
    {gmailLink && <a className="text-link" href={gmailLink} target="_blank" rel="noopener noreferrer">Open this draft in Gmail ↗</a>}
  </form>;
}
