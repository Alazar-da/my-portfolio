import { jobs } from '../data';

export default function Experience() {
  return (
    <section className="experience band" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title" className="reveal">Experience</h2>
      <ol className="jobs">
        {jobs.map((j) => (
          <li key={j.org} className="reveal">
            <p className="when">{j.when}</p>
            <div>
              <h3>{j.href ? <a href={j.href} target="_blank" rel="noreferrer">{j.org}</a> : j.org}</h3>
              <p className="meta">{j.role}</p>
              <p>{j.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
