import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { cvUrl } from '../data';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="top band">
      <a className="brand" href="#top">Alazar Damena</a>
      <nav aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="cv" href={cvUrl} target="_blank" rel="noreferrer">CV</a>
      <button
        type="button"
        className="icon"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </button>
    </header>
  );
}
