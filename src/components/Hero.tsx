import { useEffect, useRef, useState } from 'react';
import { cvUrl, layers } from '../data';
import { prefersStill } from '../motion';
import type { StackScene } from '../scene/stack';

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<StackScene | null>(null);
  const [layer, setLayer] = useState(0);
  const [auto, setAuto] = useState(() => !prefersStill());
  const [ready, setReady] = useState(false);

  const pick = (i: number) => {
    setAuto(false);
    setLayer(i);
  };

  // Three.js loads after the text, so the page is readable straight away.
  useEffect(() => {
    let gone = false;
    import('../scene/stack')
      .then(({ createStack }) => {
        if (gone || !canvas.current) return;
        scene.current = createStack(canvas.current, { still: prefersStill(), onSelect: pick });
        setReady(true);
      })
      .catch((err) => console.warn('3D scene is not available:', err));
    return () => {
      gone = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => scene.current?.select(layer), [layer, ready]);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setLayer((l) => (l + 1) % layers.length), 5500);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <section className="hero band" id="top">
      <div className="hero-text">
        <p className="open-to">Available for contract or <span className="nowrap">full-time</span> remote work</p>
        <h1><span>Alazar</span> <span>Damena</span></h1>
        <p className="lead">
          Full-stack developer in Addis Ababa. I build web and mobile products from the interface
          down to the database.
        </p>
        <p className="actions">
          <a className="button" href="#work">See my work</a>
          <a className="button quiet" href={cvUrl} target="_blank" rel="noreferrer">Read my CV</a>
        </p>
      </div>
      <div className="stage">
        <canvas ref={canvas} className={ready ? 'ready' : ''} role="img" aria-label="3D model of a software stack with four layers: interface, API, data and cloud" />
      </div>
      <div className="layers" role="group" aria-label="Layers of the stack">
        {layers.map((l, i) => (
          <button key={l.name} type="button" aria-pressed={i === layer} onClick={() => pick(i)}>
            <strong>{l.name}</strong>
            <span>{l.tech}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
