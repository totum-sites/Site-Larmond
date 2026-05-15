import { useState, useRef, useCallback } from 'react';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

const navLinks = [
  { label: 'A Clínica', href: '#clinica' },
  { label: 'A Equipe', href: '#equipe' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

const legalLinks = [
  { label: 'Política de Privacidade', href: '#' },
  { label: 'Termos de Uso', href: '#' },
];

const socialLinks = [
  {
    icon: Instagram,
    href: 'https://www.instagram.com/larmondodontologia/',
    label: 'Instagram',
  },
  {
    icon: Facebook,
    href: '#',
    label: 'Facebook',
  },
  {
    icon: MessageCircle,
    href: 'https://api.whatsapp.com/send?phone=5533988011190',
    label: 'WhatsApp',
  },
];

export default function Footer() {
  const [easterEgg, setEasterEgg] = useState(false);
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogoClick = useCallback(() => {
    clickCount.current += 1;

    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
    }

    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 2000);

    if (clickCount.current === 3) {
      setEasterEgg(true);
      clickCount.current = 0;
      if (clickTimer.current) clearTimeout(clickTimer.current);
      setTimeout(() => setEasterEgg(false), 3000);
    }
  }, []);

  return (
    <footer className="bg-chocolate pt-12 pb-6 px-6 md:px-[5vw]">
      <div className="content-max-width">
        {/* Easter Egg */}
        {easterEgg && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-caramel"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `float ${1 + Math.random() * 2}s ease-out forwards`,
                    opacity: 0.8,
                  }}
                />
              ))}
            </div>
            <div className="bg-chocolate/90 border border-caramel/30 rounded-2xl px-8 py-6 text-center animate-float">
              <p className="font-playfair text-lg italic text-caramel">
                Sorria! 😊
              </p>
            </div>
          </div>
        )}

        {/* 4 Columns: Brand | Nav | Legal | Social */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {/* Column 1 — Brand */}
          <div className="col-span-2 md:col-span-1">
            <button
              onClick={handleLogoClick}
              className="text-left cursor-pointer mb-3"
              aria-label="L'Armond Odontologia (clique 3 vezes para uma surpresa)"
            >
              <img
                src="/images/logo-light.png"
                alt="L'Armond Odontologia"
                className="h-12 w-auto"
              />
            </button>
            <p className="font-inter text-sm text-cream/50 max-w-[240px]">
              Aconchego e beleza para sorrisos perfeitos.
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <div>
            <h4 className="font-inter text-sm font-medium text-cream mb-3">
              Navegação
            </h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="font-inter text-sm text-cream/60 hover:text-caramel transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3 — Legal */}
          <div>
            <h4 className="font-inter text-sm font-medium text-cream mb-3">
              Legal
            </h4>
            <nav className="flex flex-col gap-2">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-inter text-sm text-cream/60 hover:text-caramel transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 4 — Social */}
          <div>
            <h4 className="font-inter text-sm font-medium text-cream mb-3">
              Redes Sociais
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:border-caramel hover:text-caramel transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10 mt-10 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-inter text-[13px] text-cream/40">
            © 2024 L'Armond Odontologia. Governador Valadares, MG. Todos os
            direitos reservados.
          </p>
          <a
            href="https://www.instagram.com/grupototum/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-inter text-[13px] text-cream/40 hover:text-caramel transition-colors duration-300"
          >
            Desenvolvido com carinho pelo @grupototum
          </a>
        </div>
      </div>
    </footer>
  );
}
