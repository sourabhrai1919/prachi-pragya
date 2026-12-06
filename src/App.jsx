import { MessageCircle, Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Treatments from './components/Treatments';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { telLink, whatsappLink } from './config/clinic';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Treatments />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <div className="mobile-cta" aria-label="Quick contact">
        <a className="btn btn-outline" href={telLink}>
          <Phone size={18} /> Call Now
        </a>
        <a className="btn btn-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} /> WhatsApp
        </a>
      </div>
    </>
  );
}
