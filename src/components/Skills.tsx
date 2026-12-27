import { skills } from '../data';

export default function Skills() {
  return (
    <section className="skills band" id="skills" aria-labelledby="skills-title">
      <div>
        <h2 id="skills-title">Skills</h2>
        <dl>
          {skills.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="study">
        <h2>Education</h2>
        <h3>BSc, Electro-Mechanical Engineering</h3>
        <p>Addis Ababa Science and Technology University</p>
        <p className="meta">Sep 2019 – Jun 2024</p>
        <h2>Certifications</h2>
        <h3>
          <a href="https://coursera.org/share/7ecae8fe6fd4ccb2abe6f6690522e129" target="_blank" rel="noreferrer">
            Meta Front-End Developer Professional Certificate
          </a>
        </h3>
        <p className="meta">Coursera, Jan 2024</p>
        <h3>
          <a href="https://www.freecodecamp.org/certification/fcc3ced898c-f6c1-4180-9d70-f04ffd8addbb/responsive-web-design" target="_blank" rel="noreferrer">
            Responsive Web Design
          </a>
        </h3>
        <p className="meta">freeCodeCamp</p>
      </div>
    </section>
  );
}
