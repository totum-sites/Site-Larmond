import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, MessageCircle, Mail, Clock, Instagram } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'Rua Barão do Rio Branco, 480 — Centro, Governador Valadares, MG',
    href: null,
  },
  {
    icon: Phone,
    label: 'Telefone',
    value: '(33) 98801-1190',
    href: 'tel:+5533988011190',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '(33) 99102-8082',
    href: 'https://api.whatsapp.com/send?phone=5533991028082',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'danielaarmond@hotmail.com',
    href: 'mailto:danielaarmond@hotmail.com',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: 'Seg–Sex: 8h–18h | Sáb: 8h–12h',
    href: null,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@larmondodontologia',
    href: 'https://www.instagram.com/larmondodontologia/',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!section || !left || !right) return;

    const triggers: ScrollTrigger[] = [];

    // Left column animation
    const leftChildren = left.querySelectorAll('.animate-item');
    gsap.set(leftChildren, { opacity: 0, x: -30 });
    const leftTween = gsap.to(leftChildren, {
      opacity: 1,
      x: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
    if (leftTween.scrollTrigger) triggers.push(leftTween.scrollTrigger);

    // Right column animation
    gsap.set(right, { opacity: 0, x: 30 });
    const rightTween = gsap.to(right, {
      opacity: 1,
      x: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
    if (rightTween.scrollTrigger) triggers.push(rightTween.scrollTrigger);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contato"
      className="section-padding bg-cream"
    >
      <div className="content-max-width">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div ref={leftRef}>
            <span className="animate-item label-uppercase block mb-4">
              Visite-nos
            </span>

            <h2 className="animate-item font-playfair text-[clamp(36px,5vw,56px)] font-normal text-chocolate leading-[1.15] tracking-[-0.01em]">
              Estamos em Governador Valadares
            </h2>

            <div className="animate-item w-12 h-0.5 bg-caramel my-6" />

            <div className="space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4 animate-item">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-caramel/10 flex items-center justify-center mt-0.5">
                      <Icon size={18} className="text-caramel" />
                    </div>
                    <div>
                      <span className="text-xs font-medium tracking-[0.1em] uppercase text-taupe font-inter block mb-1">
                        {item.label}
                      </span>
                      <span
                        className={`font-inter text-base text-chocolate font-light ${
                          item.href ? 'hover:text-caramel transition-colors duration-300' : ''
                        }`}
                      >
                        {item.value}
                      </span>
                    </div>
                  </div>
                );

                if (item.href) {
                  return (
                    <a
                      key={index}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {content}
                    </a>
                  );
                }

                return <div key={index}>{content}</div>;
              })}
            </div>

            {/* WhatsApp CTA */}
            <div className="animate-item mt-10">
              <a
                href="https://api.whatsapp.com/send?phone=5533988011190&text=Olá! Vim pelo site e gostaria de ter um atendimento 😊"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-caramel text-cream px-8 py-4 rounded-lg font-inter font-medium text-base transition-all duration-300 hover:bg-deep-caramel hover:-translate-y-0.5 hover:shadow-cta"
              >
                <MessageCircle size={20} />
                Agendar pelo WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column - Map */}
          <div ref={rightRef} className="flex items-center">
            <div className="w-full rounded-2xl overflow-hidden shadow-image">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3756.1234567890123!2d-41.9494!3d-18.8508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDUxJzAzLjAiUyA0McKwNTYnNTcuOCJX!5e0!3m2!1spt-BR!2sbr!4v1600000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Clínica L'Armond"
                className="grayscale-[0.2]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
