import { useEffect, useState, type FormEvent } from 'react';
import { email, links } from '../data';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Addis_Ababa' });

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const [time, setTime] = useState(() => clock.format(new Date()));

  useEffect(() => {
    const t = setInterval(() => setTime(clock.format(new Date())), 10_000);
    return () => clearInterval(t);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(`Contact form: ${res.status}`);
      form.reset();
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('failed');
    }
  }

  return (
    <section className="contact band" id="contact" aria-labelledby="contact-title">
      <div className="reveal">
        <h2 id="contact-title">Tell me what you need built</h2>
        <p className="lead">
          I am in Addis Ababa (UTC+3), where it is {time} now, and I keep overlap hours to suit your team.
        </p>
        <ul className="ways">
          <li><a href={`mailto:${email}`}>{email}</a></li>
          <li><a href="tel:+251922313333">+251 92 231 3333</a></li>
          <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
          <li><a href={links.telegram} target="_blank" rel="noreferrer">Telegram</a></li>
        </ul>
      </div>
      <form className="reveal" onSubmit={submit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required maxLength={100} />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} />
        <label htmlFor="subject">Subject (optional)</label>
        <input id="subject" name="subject" maxLength={150} />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required maxLength={5000} />
        <button className="button" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status">
          {status === 'sent' && 'Message sent. I will reply by email.'}
          {status === 'failed' && (
            <>Your message was not sent. Please email me at <a href={`mailto:${email}`}>{email}</a>.</>
          )}
        </p>
      </form>
    </section>
  );
}
