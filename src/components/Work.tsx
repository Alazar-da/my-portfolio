import { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { featured, groups, projects, type Group, type Link } from '../data';
import { tilt } from '../motion';

function Links({ name, links }: { name: string; links: Link[] }) {
  return (
    <p className="links">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${name}: ${l.label}`}>
          {l.label} <FiArrowUpRight aria-hidden="true" />
        </a>
      ))}
    </p>
  );
}

export default function Work() {
  const [group, setGroup] = useState<Group | 'All'>('All');
  const shown = projects.filter((p) => group === 'All' || p.group === group);

  return (
    <section className="work band" id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="reveal">Selected work</h2>
      <div className="deck">
        {featured.map((p, i) => (
          <article key={p.name} style={{ '--i': i } as React.CSSProperties}>
            <div className="about-work">
              <p className="meta">{p.kind}, {p.when}</p>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <p>{p.detail}</p>
              <p className="stack">{p.stack}</p>
              {p.links.length > 0 && <Links name={p.name} links={p.links} />}
            </div>
            <div className="shot" {...tilt}>
              <img src={p.image} alt={p.alt} width="1200" height="640" loading="lazy" />
            </div>
          </article>
        ))}
      </div>

      <div className="more-head reveal">
        <h2 id="more">More projects</h2>
        <div className="chips" role="group" aria-label="Filter projects">
          {(['All', ...groups] as const).map((g) => (
            <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>
          ))}
        </div>
      </div>
      <ul className="grid" key={group}>
        {shown.map((p, i) => (
          <li key={p.name} className="card" style={{ '--i': i } as React.CSSProperties} {...tilt}>
            <h3>{p.name}</h3>
            <p className="meta">{p.group}, {p.when}</p>
            <p>{p.text}</p>
            <p className="stack">{p.stack}</p>
            {p.links && <Links name={p.name} links={p.links} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
