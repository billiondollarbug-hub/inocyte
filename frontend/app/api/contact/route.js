// Contact form -> email via Resend.
// Secret: RESEND_API_KEY (set in Cloudflare). Vars: SALES_EMAIL, RESEND_FROM_EMAIL (wrangler.jsonc).

const MAX = { name: 100, email: 254, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const esc = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Strip CR/LF so visitors can't inject mail headers.
const oneLine = (s) => String(s || '').replace(/[\r\n]+/g, ' ').trim();

export async function POST(request) {
  // Same-origin only.
  const origin = request.headers.get('origin');
  if (origin) {
    let host = null;
    try {
      host = new URL(origin).host;
    } catch {}
    if (host !== request.headers.get('host')) return json({ message: 'Forbidden.' }, 403);
  }

  let data;
  try {
    data = await request.json();
  } catch {}
  if (!data || typeof data !== 'object') return json({ message: 'Invalid request.' }, 400);

  // Honeypot: real visitors never fill this hidden field.
  if (data.website) return json({ message: 'Message sent.' });

  const name = oneLine(data.name);
  const email = oneLine(data.email);
  const subject = oneLine(data.subject);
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

  const { RESEND_API_KEY, SALES_EMAIL, RESEND_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !SALES_EMAIL || !RESEND_FROM_EMAIL) {
    console.error('Contact form is missing configuration');
    return json({ message: 'Contact form is not configured yet.' }, 500);
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: `Inocyte Website <${RESEND_FROM_EMAIL}>`,
        to: [SALES_EMAIL],
        reply_to: email,
        subject: `[Inocyte website] ${subject || 'New message'} - from ${name}`,
        html: `<h2>New message from inocyte.com</h2>
<p><strong>Name:</strong> ${esc(name)}<br><strong>Email:</strong> ${esc(email)}<br><strong>Subject:</strong> ${esc(subject || '(none)')}</p>
<p style="white-space:pre-wrap">${esc(message)}</p>`,
        text: `New message from inocyte.com\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || '(none)'}\n\n${message}\n`,
      }),
    });
    if (!res.ok) {
      console.error('Resend error', res.status, await res.text());
      return json({ message: 'Could not send your message. Please try again.' }, 502);
    }
  } catch (err) {
    console.error('Resend request failed', err);
    return json({ message: 'Could not send your message. Please try again.' }, 502);
  }
  return json({ message: 'Message sent.' });
}
