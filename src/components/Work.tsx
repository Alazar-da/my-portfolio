import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '../data';
import Tibeb from './Tibeb';

export default function Work() {
  return (
    <section className="work band" id="work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      {projects.map((p) => (
        <article key={p.name}>
          <div className="shot">
            {p.image ? (
              <img src={p.image} alt={p.alt} width="1200" height="500" loading="lazy" />
            ) : (
              <Tibeb cell={5} rows={3} />
            )}
          </div>
          <div className="about">
            <h3>{p.name}</h3>
            <p className="meta">{p.kind}. {p.when}</p>
            <p>{p.text}</p>
            <p>{p.detail}</p>
            <p className="stack">{p.stack}</p>
            {p.links.length > 0 && (
              <p className="links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${p.name}: ${l.label}`}>
                    {l.label} <FiArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </p>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
