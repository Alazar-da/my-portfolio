import { skills } from '../data';

export default function Skills() {
  return (
    <section className="skills band" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="reveal">Skills</h2>
      <dl>
        {skills.map(([group, items]) => (
          <div key={group} className="reveal">
            <dt>{group}</dt>
            {items.map((s) => <dd key={s}>{s}</dd>)}
          </div>
        ))}
      </dl>
    </section>
  );
}
