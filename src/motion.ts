import { useEffect, useRef, useState, type PointerEvent } from 'react';

export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fades in every .reveal element once, and keeps the scroll progress in --scroll. */
export function usePageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        seen.unobserve(e.target);
      }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => seen.observe(el));
    let queued = 0;
    const update = () => {
      queued = 0;
      root.style.setProperty('--scroll', String(scrollY / Math.max(1, root.scrollHeight - innerHeight)));
      const jobs = document.querySelector<HTMLElement>('.jobs');
      if (jobs) {
        const r = jobs.getBoundingClientRect();
        jobs.style.setProperty('--drawn', String(Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height))));
      }
    };
    const onScroll = () => { queued ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(queued);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);
}

/** The id of the section in the middle of the screen. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  const key = ids.join();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
        else setActive((a) => (a === e.target.id ? '' : a));
      }),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    key.split(',').forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [key]);
  return active;
}

/** Tilts a card toward the pointer and moves its light with it. */
export const tilt = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse' || prefersStill()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  },
};

/** Counts up to a number the first time it is seen. */
export function useCountUp(to: number) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!ref.current || prefersStill()) return;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        setN(Math.round(to * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return [ref, n] as const;
}
