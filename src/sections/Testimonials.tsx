import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Toninho GV',
    text: 'Hoje terminou a parte ortodôntica do meu tratamento. Foram dois anos e quatro meses de muita paciência, dor e expectativa que por fim, se justificaram nas imagens do scanner num breve antes e agora. Obrigado dra. Jocely pela dedicação! Admirável seu trabalho, uma arte! Obrigado a todas as mulheres da L\'armond, por esse profissionalismo diferenciado; que time competente!',
  },
  {
    name: 'Pedro Diniz',
    text: 'Minha experiência está sendo a melhor possível após uma indicação de um amigo pela clínica. Dessa forma posso dizer que estou impressionado com o profissionalismo de todos, com a estrutura e com a simpatia e acolhimento por parte dos funcionários. Com certeza a clínica L\'Armond se tornou referência em minha vida.',
  },
  {
    name: 'Carlos',
    text: 'O tratamento foi excelente, desde a recepção, o tratamento do princípio até o fim, todas as pessoas amabilíssimas, educadíssimas, tratáveis, sem exceções. Doutoras, assistentes e recepcionistas, agradeço a todas, e Deus os abençoe grandemente em nome de Jesus amém!',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const carousel = carouselRef.current;
    if (!section || !header || !carousel) return;

    const triggers: ScrollTrigger[] = [];

    // Header animation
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

    // Cards animation
    const cards = carousel.querySelectorAll('.testimonial-card');
    gsap.set(cards, { opacity: 0, x: 60 });
    const cardsTween = gsap.to(cards, {
      opacity: 1,
      x: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: carousel,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
    if (cardsTween.scrollTrigger) triggers.push(cardsTween.scrollTrigger);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const updateScrollButtons = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    setCanScrollLeft(carousel.scrollLeft > 10);
    setCanScrollRight(
      carousel.scrollLeft < carousel.scrollWidth - carousel.clientWidth - 10
    );
  };

  const scroll = (direction: 'left' | 'right') => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const scrollAmount = 384;
    carousel.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
    setTimeout(updateScrollButtons, 300);
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.addEventListener('scroll', updateScrollButtons, { passive: true });
    return () => carousel.removeEventListener('scroll', updateScrollButtons);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="depoimentos"
      className="section-padding bg-chocolate"
    >
      <div className="content-max-width">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="animate-item label-uppercase text-caramel block mb-4">
            Histórias de Sorrisos
          </span>
          <h2 className="animate-item font-playfair text-[clamp(36px,5vw,56px)] font-normal text-cream leading-[1.15] tracking-[-0.01em] mb-4">
            O que nossos pacientes dizem
          </h2>
          <p className="animate-item font-inter text-lg text-cream/70 font-light max-w-[600px] mx-auto">
            Nossa maior felicidade é ouvir que nossos pacientes estão mais
            próximos das pessoas que amam e superaram a vergonha de sorrir.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Fade gradients */}
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-chocolate to-transparent z-10 pointer-events-none hidden lg:block" />

          {/* Navigation Arrows */}
          <button
            onClick={() => scroll('left')}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-11 h-11 rounded-full border border-cream/30 flex items-center justify-center text-cream transition-all duration-300 hover:bg-cream/10 hidden lg:flex ${
              !canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            aria-label="Depoimento anterior"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-11 h-11 rounded-full border border-cream/30 flex items-center justify-center text-cream transition-all duration-300 hover:bg-cream/10 hidden lg:flex ${
              !canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            aria-label="Próximo depoimento"
          >
            <ChevronRight size={20} />
          </button>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-6 px-6"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card flex-shrink-0 w-[340px] md:w-[380px] bg-cream/[0.06] border border-caramel/15 rounded-2xl p-8 md:p-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-caramel text-caramel"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-playfair text-lg italic text-cream/90 leading-[1.7] mb-6">
                  "{testimonial.text}"
                </p>

                {/* Divider */}
                <div className="w-8 h-px bg-caramel/30 mb-5" />

                {/* Author */}
                <span className="font-inter text-base font-medium text-cream">
                  {testimonial.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
