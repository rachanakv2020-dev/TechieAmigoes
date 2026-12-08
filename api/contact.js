const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const service = String(body.service || '').trim();
  const details = String(body.details || '').trim();
  const business = String(body.business || '').trim();
  const budget = String(body.budget || '').trim();
  const timeline = String(body.timeline || '').trim();

  if (!name || !EMAIL_RE.test(email) || !service || !details) {
    return res.status(400).json({ error: 'Please provide your name, a valid email, a project type, and project details.' });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;

  try {
    if (resendKey) {
      const toEmail = process.env.CONTACT_TO_EMAIL || 'hello@techieamigoes.com';
      const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Techie Amigoes <onboarding@resend.dev>';
      const text = [
        `Name: ${name}`,
        `Email: ${email}`,
        business ? `Company: ${business}` : null,
        `Project type: ${service}`,
        budget ? `Budget: ${budget}` : null,
        timeline ? `Timeline: ${timeline}` : null,
        '',
        'Message:',
        details,
      ]
        .filter(Boolean)
        .join('\n');

      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Project enquiry from ${name} (${service})`,
          text,
        }),
      });
      if (!upstream.ok) {
        return res.status(502).json({ error: 'Could not send enquiry right now. Please try again.' });
      }
      return res.status(200).json({ ok: true });
    }

    if (formspreeEndpoint) {
      const upstream = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, business, service, budget, timeline, details }),
      });
      if (!upstream.ok) {
        return res.status(502).json({ error: 'Could not send enquiry right now. Please try again.' });
      }
      return res.status(200).json({ ok: true });
    }

    return res.status(503).json({
      error: 'Direct enquiry delivery is not configured on this environment yet. You can email hello@techieamigoes.com directly.',
    });
  } catch {
    return res.status(500).json({ error: 'Network error while sending your enquiry. Please try again.' });
  }
}
