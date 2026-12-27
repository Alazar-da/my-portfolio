import { useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { cvUrl } from '../data';
import { useActiveSection } from '../motion';

const sections = [
  ['work', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];
const ids = sections.map(([id]) => id);

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  return (
    <header className={`top band ${open ? 'open' : ''}`} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <a className="brand" href="#top"><img src="/favicon.svg" alt="" width="30" height="30" />Alazar Damena</a>
      <nav id="menu" aria-label="Sections" onClick={() => setOpen(false)}>
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
        ))}
        <a href={cvUrl} target="_blank" rel="noreferrer">CV</a>
      </nav>
      <button type="button" className="icon" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </button>
      <button type="button" className="icon menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}>
        {open ? <FiX /> : <FiMenu />}
      </button>
      <span className="progress" aria-hidden="true" />
    </header>
  );
}
