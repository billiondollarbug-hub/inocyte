import { Resend } from 'resend';

export async function POST(request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !message) {
      return Response.json({ error: 'Please fill in all required fields.' }, { status: 400 });
    }

    const toEmail = process.env.SALES_EMAIL;
    if (!toEmail) {
      return Response.json({ error: 'Contact form is not configured yet.' }, { status: 500 });
    }

    await resend.emails.send({
      from: `INOCYTE Website <${process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'}>`,
      to: [toEmail],
      replyTo: email,
      subject: subject ? `INOCYTE enquiry: ${subject}` : `INOCYTE website message from ${name}`,
      html: `
        <h2>New message from inocyte.com</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject || '(none)'}</p>
        <p><strong>Message:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error('Resend error:', error);
    return Response.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
