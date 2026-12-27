import Header from './components/Header';
import Hero from './components/Hero';
import Current from './components/Current';
import Work from './components/Work';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { usePageMotion } from './motion';

export default function App() {
  usePageMotion();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Current />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="band">
        <p>© {new Date().getFullYear()} Alazar Damena Girma, Addis Ababa</p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
