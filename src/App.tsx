import Header from './components/Header';
import Hero from './components/Hero';
import Current from './components/Current';
import Work from './components/Work';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Tibeb from './components/Tibeb';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Current />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer>
        <Tibeb cell={4} />
        <p className="band">© {new Date().getFullYear()} Alazar Damena Girma, Addis Ababa</p>
      </footer>
    </>
  );
}
