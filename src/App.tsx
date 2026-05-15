import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Clinic from './sections/Clinic';
import Team from './sections/Team';
import Services from './sections/Services';
import Testimonials from './sections/Testimonials';
import Gallery from './sections/Gallery';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import FloatingWhatsApp from './sections/FloatingWhatsApp';

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Clinic />
        <Team />
        <Services />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
