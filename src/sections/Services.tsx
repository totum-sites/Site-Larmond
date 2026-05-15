import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  label: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  whatsappText: string;
}

const services: Service[] = [
  {
    label: 'Tecnologia',
    title: 'Planejamento Digital',
    description:
      'Você já pensou em ver como o seu sorriso vai ficar, antes mesmo de começarmos o tratamento?',
    fullDescription:
      'Você já pensou em ver como o seu sorriso vai ficar, antes mesmo de começarmos o tratamento? Através do teste do sorriso, validamos o projeto realizado, alinhando as expectativas do paciente com o resultado final. Nossa tecnologia de planejamento digital permite simular o resultado final do seu tratamento com precisão milimétrica, garantindo previsibilidade e tranquilidade em cada etapa.',
    image: '/images/svc-digital.jpg',
    whatsappText: 'Olá! Vim pelo site e gostaria de saber mais sobre o Planejamento Digital 😊',
  },
  {
    label: 'Prevenção',
    title: 'Airflow',
    description:
      'A melhor forma de combater o biofilme dental. Somos a única clínica em Governador Valadares com este equipamento.',
    fullDescription:
      'A melhor forma de combater o biofilme dental. Somos a única clínica em Governador Valadares com este equipamento. O Airflow é um sistema de higiene bucal que utiliza água, ar e pó fino para remover biofilme, manchas e tártaro de forma suave, eficiente e confortável. O tratamento é indolor e proporciona uma sensação de limpeza incomparável.',
    image: '/images/svc-airflow-real.jpg',
    whatsappText: 'Olá! Vim pelo site e gostaria de saber mais sobre o Airflow 😊',
  },
  {
    label: 'Experiência',
    title: 'Ambiente Acolhedor',
    description:
      'A recepção, o cheiro, a música, a decoração, o melhor café, a água geladinha — tudo pensado com carinho.',
    fullDescription:
      'A recepção, o cheiro, a música, a decoração, o melhor café, a água geladinha — é tudo pensado com muito carinho para te acolher e fazer você se sentir em casa. Na L\'Armond, acreditamos que o ambiente faz parte do tratamento. Cada detalhe foi cuidadosamente planejado para que sua experiência seja única, relaxante e memorável.',
    image: '/images/ambiente-real.jpg',
    whatsappText: 'Olá! Vim pelo site e gostaria de conhecer a clínica pessoalmente 😊',
  },
  {
    label: 'Resultados',
    title: 'Transformações Reais',
    description:
      'Nossos pacientes chegam até nós desejando uma verdadeira transformação.',
    fullDescription:
      'Nossos pacientes chegam até nós desejando uma verdadeira transformação. Nossa missão é devolver a alegria de um sorriso confiante. Combinando tecnologia de ponta, expertise clínica e um olhar artístico, criamos sorrisos que transformam vidas. Cada caso é único e merece um tratamento personalizado.',
    image: '/images/svc-resultados.jpg',
    whatsappText: 'Olá! Vim pelo site e gostaria de saber mais sobre os tratamentos de transformação de sorriso 😊',
  },
];

function ServiceModal({
  service,
  onClose,
}: {
  service: Service;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-chocolate/60 backdrop-blur-sm" />

      {/* Card */}
      <div
        className="relative bg-cream rounded-2xl shadow-image max-w-[560px] w-full overflow-hidden animate-in fade-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-cream/80 backdrop-blur flex items-center justify-center text-chocolate hover:bg-cream transition-colors duration-200"
          aria-label="Fechar"
        >
          <X size={20} />
        </button>

        {/* Image */}
        <div className="h-[220px] overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-8">
          <span className="text-[11px] font-medium tracking-[0.15em] uppercase text-caramel font-inter">
            {service.label}
          </span>
          <h3 className="font-playfair text-2xl text-chocolate mt-2 mb-1">
            {service.title}
          </h3>
          <div className="w-10 h-0.5 bg-caramel my-4" />
          <p className="font-inter text-base text-chocolate/80 font-light leading-relaxed mb-6">
            {service.fullDescription}
          </p>
          <a
            href={`https://api.whatsapp.com/send?phone=5533988011190&text=${encodeURIComponent(service.whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Saiba mais
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;
    if (!section || !header || !cards) return;

    const triggers: ScrollTrigger[] = [];

    const headerChildren = header.querySelectorAll('.animate-item');
    gsap.set(headerChildren, { opacity: 0, y: 25 });
    const headerTween = gsap.to(headerChildren, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
    if (headerTween.scrollTrigger) triggers.push(headerTween.scrollTrigger);

    const cardElements = cards.querySelectorAll('.service-card');
    gsap.set(cardElements, { opacity: 0, y: 40 });
    const cardsTween = gsap.to(cardElements, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cards,
        start: 'top 78%',
        toggleActions: 'play none none none',
      },
    });
    if (cardsTween.scrollTrigger) triggers.push(cardsTween.scrollTrigger);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="diferenciais"
        className="section-padding"
        style={{
          background:
            'linear-gradient(180deg, #FDFBF7 0%, rgba(212,165,116,0.04) 100%)',
        }}
      >
        <div className="content-max-width">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-16">
            <span className="animate-item label-uppercase block mb-4">
              Diferenciais
            </span>
            <h2 className="animate-item font-playfair text-[clamp(36px,5vw,56px)] font-normal text-chocolate leading-[1.15] tracking-[-0.01em]">
              Tecnologia e Excelência
            </h2>
          </div>

          {/* Services Grid */}
          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <button
                key={index}
                onClick={() => setSelectedService(service)}
                className="service-card group bg-white rounded-2xl shadow-card border border-caramel/15 overflow-hidden transition-all duration-400 hover:-translate-y-1.5 hover:shadow-card-hover text-left cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-[200px] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <span className="text-[11px] font-medium tracking-[0.15em] uppercase text-caramel font-inter">
                    {service.label}
                  </span>
                  <h3 className="font-playfair text-2xl text-chocolate mt-2 mb-3">
                    {service.title}
                  </h3>
                  <p className="font-inter text-base text-chocolate/75 font-light leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-2 font-inter text-sm text-caramel font-medium group-hover:underline transition-all duration-300">
                    Saiba mais
                    <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </>
  );
}
