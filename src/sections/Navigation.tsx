import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'A Clínica', href: '#clinica' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-400 ${
          scrolled
            ? 'bg-cream/95 shadow-header backdrop-blur-xl h-24 md:h-28'
            : 'bg-transparent h-20 md:h-24'
        }`}
      >
        <div className="content-max-width w-full flex items-center justify-between px-6 md:px-[5vw]">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="relative flex items-center"
          >
            <img
              src={scrolled ? '/images/logo-dark.png' : '/images/logo-light.png'}
              alt="L'Armond Odontologia"
              className="h-14 md:h-[72px] w-auto transition-all duration-300"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`relative font-inter text-sm font-normal transition-colors duration-300 ${
                  scrolled
                    ? 'text-chocolate hover:text-caramel'
                    : 'text-cream/90 hover:text-cream'
                } ${activeSection === link.href ? 'text-caramel' : ''}`}
              >
                {link.label}
                {activeSection === link.href && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-caramel" />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="https://api.whatsapp.com/send?phone=5533988011190&text=Olá! Vim pelo site e gostaria de ter um atendimento 😊"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center px-6 py-2.5 rounded-lg font-inter text-sm font-medium transition-all duration-300 ${
                scrolled
                  ? 'bg-caramel text-cream hover:bg-deep-caramel'
                  : 'bg-caramel/90 text-cream hover:bg-caramel'
              }`}
            >
              Agendar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className={`lg:hidden p-2 transition-colors duration-300 ${
              scrolled ? 'text-chocolate' : 'text-cream'
            }`}
            aria-label="Abrir menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-cream transition-transform duration-400 lg:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <div className="flex flex-col h-full px-8 py-6">
          <div className="flex justify-between items-center mb-16">
            <img src="/images/logo-dark.png" alt="L'Armond Odontologia" className="h-10 w-auto" />
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 text-chocolate"
              aria-label="Fechar menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-8 flex-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="font-playfair text-3xl text-chocolate hover:text-caramel transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="https://api.whatsapp.com/send?phone=5533988011190&text=Olá! Vim pelo site e gostaria de ter um atendimento 😊"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary justify-center w-full"
          >
            Agendar Consulta
          </a>
        </div>
      </div>
    </>
  );
}
