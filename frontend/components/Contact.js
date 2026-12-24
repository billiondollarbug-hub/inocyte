'use client';

import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setStatus('');
    const fd = new FormData(e.currentTarget);
    const body = {
      name: fd.get('name'),
      email: fd.get('email'),
      subject: fd.get('subject'),
      message: fd.get('message'),
    };
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const result = await res.json();
      if (res.ok) {
        setStatus('Thank you! Your message has been sent.');
        e.target.reset();
      } else {
        setStatus(result.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('Could not send your message. Please check your connection.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="c-name">Name *</label>
          <input id="c-name" name="name" required placeholder="Your name" />
        </div>
        <div className="form-field">
          <label htmlFor="c-email">Email Address *</label>
          <input id="c-email" name="email" type="email" required placeholder="you@example.com" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="c-subject">Subject</label>
        <input id="c-subject" name="subject" placeholder="What is this about?" />
      </div>
      <div className="form-field">
        <label htmlFor="c-message">Message *</label>
        <textarea id="c-message" name="message" required placeholder="Tell us about your idea or how we can help." />
      </div>
      <button className="form-submit" type="submit" disabled={sending}>
        {sending ? 'Sending...' : 'Send Message'}
      </button>
      <div className="form-status" role="status" aria-live="polite">{status}</div>
    </form>
  );
}
