import { useEffect, useState } from 'react';
import { cvUrl } from '../data';
import Tibeb from './Tibeb';

const clock = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Africa/Addis_Ababa',
});

export default function Hero() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <h1>Alazar Damena, <span className="nowrap">full-stack</span> developer</h1>
        <p className="lead">
          I have built web and mobile applications for clients since 2022, strongest in React,
          Next.js and TypeScript. I co-founded Mina Technologies, and I am currently building a
          NestJS and PostgreSQL point of sale that connects to Ethiopia’s national e-invoicing
          platform.
        </p>
        <p className="actions">
          <a className="button" href="#contact">Contact me</a>
          <a className="button quiet" href={cvUrl} target="_blank" rel="noreferrer">Read my CV</a>
        </p>
        <dl className="facts">
          <div>
            <dt>Available for</dt>
            <dd>Contract or full-time remote work</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>Addis Ababa (UTC+3), now {clock.format(now)}, with overlap hours to suit the team</dd>
          </div>
        </dl>
      </div>
      <div className="hero-cloth">
        <Tibeb cell={7} rows={5} />
        <img src="/portrait.webp" width="447" height="558" alt="Alazar Damena, smiling with arms crossed" fetchPriority="high" />
      </div>
    </section>
  );
}
