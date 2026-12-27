import { featured, projects } from '../data';
import { tilt, useCountUp } from '../motion';

function Stat({ to, plus, label }: { to: number; plus?: boolean; label: string }) {
  const [ref, n] = useCountUp(to);
  return (
    <div>
      <dt>{label}</dt>
      <dd ref={ref}>{n}{plus && '+'}</dd>
    </div>
  );
}

export default function About() {
  // Everything listed on the page, plus e-Hisaab.
  const listed = featured.length + projects.length + 1;
  return (
    <section className="about band" id="about" aria-labelledby="about-title">
      <div className="portrait reveal" {...tilt}>
        <img src="/portrait.webp" width="447" height="558" alt="Alazar Damena, smiling with arms crossed" loading="lazy" />
      </div>
      <div className="reveal">
        <h2 id="about-title">An engineer who works directly with clients</h2>
        <p className="lead">
          I trained in electro-mechanical engineering, co-founded Mina Technologies in 2022, and
          have built software for clients ever since: property, retail, inventory, finance and
          community products. I take a project from the first requirements conversation through
          testing and release.
        </p>
        <dl className="stats">
          <Stat to={listed} plus label="projects built" />
          <Stat to={10} plus label="clients served" />
          <Stat to={new Date().getFullYear() - 2022} plus label="years building for clients" />
        </dl>
        <div className="study">
          <div>
            <h3>BSc, Electro-Mechanical Engineering</h3>
            <p className="meta">Addis Ababa Science and Technology University, Sep 2019 – Jun 2024</p>
          </div>
          <div>
            <h3><a href="https://coursera.org/share/7ecae8fe6fd4ccb2abe6f6690522e129" target="_blank" rel="noreferrer">Meta Front-End Developer Professional Certificate</a></h3>
            <p className="meta">Coursera, Jan 2024</p>
          </div>
          <div>
            <h3><a href="https://www.freecodecamp.org/certification/fcc3ced898c-f6c1-4180-9d70-f04ffd8addbb/responsive-web-design" target="_blank" rel="noreferrer">Responsive Web Design</a></h3>
            <p className="meta">freeCodeCamp</p>
          </div>
        </div>
      </div>
    </section>
  );
}
