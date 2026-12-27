import { jobs } from '../data';

export default function Experience() {
  return (
    <section className="experience band" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol className="jobs">
        {jobs.map((j) => (
          <li key={j.org}>
            <p className="when">{j.when}</p>
            <div>
              <h3>{j.href ? <a href={j.href} target="_blank" rel="noreferrer">{j.org}</a> : j.org}</h3>
              <p className="meta">{j.role}</p>
              <p>{j.text}</p>
              {j.builds && (
                <ul className="builds">
                  {j.builds.map((b) => (
                    <li key={b.name}>
                      <h4>{b.name}</h4>
                      <p className="meta">{b.when}</p>
                      <p>{b.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
