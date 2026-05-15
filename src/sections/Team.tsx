import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TeamMember {
  name: string;
  credential: string;
  bio: string;
  fullBio: string;
  image: string;
  faceFocus: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Dra. Daniela Armond',
    credential: 'CRO-MG: 20311',
    bio: 'Dentista há 29 anos, doutora Daniela sempre exerceu a Odontologia atendendo em consultório, e também como docente, dando aulas na própria faculdade em que se formou.',
    fullBio: 'Dentista há 29 anos, doutora Daniela sempre exerceu a Odontologia atendendo em consultório, e também como docente, dando aulas na própria faculdade em que se formou. Fundadora da L\'Armond Odontologia, sua visão de criar um ambiente acolhedor e de excelência transformou a clínica em referência em Governador Valadares.',
    image: '/images/dra-daniela-perfil.jpg',
    faceFocus: 'center 25%',
  },
  {
    name: 'Dra. Gabriela',
    credential: 'Cirurgiã-Dentista — Sócia',
    bio: 'Profissional de excelência que reflete os valores da nossa empresa e incorpora tudo o que almejamos para o futuro.',
    fullBio: 'A L\'Armond tem o orgulho de apresentar a Dra. Gabriela como nossa sócia. Uma profissional de excelência, que reflete os valores da nossa empresa e incorpora tudo o que almejamos para o futuro. Sua dedicação e cuidado com cada paciente fazem dela uma parte essencial da nossa equipe.',
    image: '/images/dra-gabriela.jpg',
    faceFocus: 'center 20%',
  },
  {
    name: 'Equipe L\'Armond',
    credential: 'Assistência & Recepção',
    bio: 'Nossa equipe de assistentes e recepcionistas está sempre pronta para tornar sua visita uma experiência acolhedora.',
    fullBio: 'Nossa equipe completa de profissionais qualificados que trabalha em conjunto para oferecer o melhor atendimento odontológico. Cada membro é cuidadosamente selecionado para garantir que nossos valores de acolhimento, excelência e cuidado sejam mantidos em cada atendimento.',
    image: '/images/equipe-real.jpg',
    faceFocus: 'center 30%',
  },
];

function TeamModal({
  member,
  onClose,
}: {
  member: TeamMember;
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
        className="relative bg-cream rounded-2xl shadow-image max-w-[480px] w-full overflow-hidden animate-in fade-in zoom-in-95 duration-300"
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

        {/* Image — face-focused crop */}
        <div className="h-[320px] overflow-hidden">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
            style={{ objectPosition: member.faceFocus }}
          />
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="font-playfair text-2xl text-chocolate mb-1">
            {member.name}
          </h3>
          <span className="text-xs font-medium tracking-[0.15em] uppercase text-taupe font-inter">
            {member.credential}
          </span>
          <div className="w-10 h-0.5 bg-caramel my-5" />
          <p className="font-inter text-base text-chocolate/80 font-light leading-relaxed">
            {member.fullBio}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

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

    const cardElements = cards.querySelectorAll('.team-card');
    gsap.set(cardElements, { opacity: 0, y: 50 });
    const cardsTween = gsap.to(cardElements, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cards,
        start: 'top 75%',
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
        id="equipe"
        className="section-padding bg-cream border-t border-caramel/20"
      >
        <div className="content-max-width">
          {/* Header */}
          <div ref={headerRef} className="text-center max-w-[600px] mx-auto mb-16">
            <span className="animate-item label-uppercase block mb-4">
              Quem Cuida de Você
            </span>
            <h2 className="animate-item font-playfair text-[clamp(36px,5vw,56px)] font-normal text-chocolate leading-[1.15] tracking-[-0.01em] mb-4">
              Nossa Equipe
            </h2>
            <p className="animate-item font-inter text-lg text-chocolate/70 font-light">
              Trabalhar em equipe é um fator decisivo para o sucesso de qualquer
              tratamento! Aqui, tecnologia e especialidades se complementam.
            </p>
          </div>

          {/* Team Grid */}
          <div
            ref={cardsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {teamMembers.map((member, index) => (
              <button
                key={index}
                onClick={() => setSelectedMember(member)}
                className="team-card group bg-white rounded-2xl shadow-card border border-caramel/15 overflow-hidden transition-all duration-400 hover:-translate-y-1.5 hover:shadow-card-hover text-left cursor-pointer"
              >
                {/* Image — face-focused */}
                <div className="relative h-[280px] overflow-hidden">
                  <img
                    src={member.image}
                    alt={`Foto de ${member.name}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ objectPosition: member.faceFocus }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-chocolate/0 group-hover:bg-chocolate/10 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <h3 className="font-playfair text-2xl text-chocolate mb-1">
                    {member.name}
                  </h3>
                  <span className="text-xs font-medium tracking-[0.15em] uppercase text-taupe font-inter">
                    {member.credential}
                  </span>
                  <p className="mt-4 font-inter text-base text-chocolate/80 font-light leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>
                  <span className="inline-block mt-4 text-sm text-caramel font-inter font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Clique para conhecer mais →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedMember && (
        <TeamModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      )}
    </>
  );
}
