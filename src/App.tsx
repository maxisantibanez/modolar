import { AboutSection } from './components/AboutSection';
import { Capabilities } from './components/Capabilities';
import { CaseStudies } from './components/CaseStudies';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Methodology } from './components/Methodology';
import { Navbar } from './components/Navbar';
import { SteelProcess } from './components/SteelProcess';

const steel = document.body.dataset.page === 'armaduras';

export default function App() {
  return (
    <>
      <a className="skip" href="#contenido">
        Ir al contenido
      </a>
      <Navbar steel={steel} />
      <main id="contenido">
        <Hero steel={steel} />
        {steel ? <SteelProcess /> : <Capabilities />}
        <CaseStudies steel={steel} />
        <Methodology steel={steel} />
        <AboutSection />
        <ContactSection steel={steel} />
      </main>
      <Footer />
    </>
  );
}
