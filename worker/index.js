// Inocyte contact form -> email via Resend.
// Handles POST /api/contact. Everything else is served as static assets.
//
// Required secret (never commit it):  RESEND_API_KEY
// Variables (set in wrangler.jsonc):  CONTACT_TO, CONTACT_FROM

const MAX = { name: 100, email: 254, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Strip CR/LF so visitors can't inject mail headers via the subject/name.
const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ').trim();

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== '/api/contact') {
      return env.ASSETS ? env.ASSETS.fetch(request) : new Response('Not found', { status: 404 });
    }
    if (request.method !== 'POST') {
      return json({ message: 'Method not allowed.' }, 405);
    }

    // Same-origin only (blocks other websites from using this endpoint).
    const origin = request.headers.get('Origin');
    if (origin && new URL(origin).host !== url.host) {
      return json({ message: 'Forbidden.' }, 403);
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ message: 'Invalid request.' }, 400);
    }

    // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
    if (data.website) return json({ message: 'Message sent.' });

    const name = oneLine(data.name || '');
    const email = oneLine(data.email || '');
    const subject = oneLine(data.subject || '');
    const message = String(data.message || '').trim();

    if (!name || !email || !message) {
      return json({ message: 'Please fill in Name, Email, and Message.' }, 400);
    }
    if (!EMAIL_RE.test(email)) {
      return json({ message: 'Please enter a valid email address.' }, 400);
    }
    if (name.length > MAX.name || email.length > MAX.email || subject.length > MAX.subject || message.length > MAX.message) {
      return json({ message: 'One of the fields is too long.' }, 400);
    }
    if (!env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set');
      return json({ message: 'Contact form is not configured yet.' }, 500);
    }

    const finalSubject = `[Inocyte website] ${subject || 'New message'} - from ${name}`;
    const html = `
      <div style="font-family:Arial,sans-serif;font-size:15px;color:#111;line-height:1.5">
        <h2 style="margin:0 0 12px">New message from inocyte.com</h2>
        <p><strong>Name:</strong> ${esc(name)}<br>
           <strong>Email:</strong> ${esc(email)}<br>
           <strong>Subject:</strong> ${esc(subject || '(none)')}</p>
        <hr style="border:none;border-top:1px solid #ddd">
        <p style="white-space:pre-wrap">${esc(message)}</p>
      </div>`;
    const text = `New message from inocyte.com\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || '(none)'}\n\n${message}\n`;

    let res;
    try {
      res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM,
          to: [env.CONTACT_TO],
          reply_to: email, // hitting "Reply" answers the visitor directly
          subject: finalSubject,
          html,
          text,
        }),
      });
    } catch (err) {
      console.error('Resend request failed', err);
      return json({ message: 'Could not send your message. Please try again.' }, 502);
    }

    if (!res.ok) {
      console.error('Resend error', res.status, await res.text());
      return json({ message: 'Could not send your message. Please try again.' }, 502);
    }
    return json({ message: 'Message sent.' });
  },
};
