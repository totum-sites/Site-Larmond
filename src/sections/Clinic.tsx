import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Clinic() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    if (!section || !image || !content) return;

    const triggers: ScrollTrigger[] = [];

    gsap.set(image, { opacity: 0, x: -40 });
    const imgTween = gsap.to(image, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
    if (imgTween.scrollTrigger) triggers.push(imgTween.scrollTrigger);

    const contentChildren = content.querySelectorAll('.animate-item');
    gsap.set(contentChildren, { opacity: 0, y: 25 });
    const contentTween = gsap.to(contentChildren, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      delay: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
    if (contentTween.scrollTrigger) triggers.push(contentTween.scrollTrigger);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="clinica"
      className="section-padding bg-cream"
    >
      <div className="content-max-width">
        {/* Gestalt: Equal height columns with aligned content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* Image — fills full column height */}
          <div ref={imageRef} className="order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-image h-full min-h-[400px] lg:min-h-0">
              <img
                src="/images/dra-daniela-real.jpg"
                alt="Dra. Daniela Armond na recepção da L'Armond Odontologia"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content — vertically centered, equal height to image */}
          <div
            ref={contentRef}
            className="order-1 lg:order-2 flex flex-col justify-center"
          >
            <span className="animate-item label-uppercase block mb-4">
              A Clínica
            </span>

            <h2 className="animate-item font-playfair text-[clamp(36px,5vw,56px)] font-normal text-chocolate leading-[1.15] tracking-[-0.01em]">
              Bem-vindo à L'Armond
            </h2>

            <div className="animate-item w-12 h-0.5 bg-caramel my-6" />

            <div className="space-y-5">
              <p className="animate-item font-inter text-lg text-chocolate font-light leading-relaxed">
                Em nossa clínica, cuidamos de sorrisos com paixão e dedicação há
                vários anos. Acolhemos você como parte de nossa família,
                proporcionando um atendimento personalizado. Venha sorrir com
                confiança.
              </p>

              <p className="animate-item font-inter text-lg text-chocolate font-light leading-relaxed">
                Oferecemos qualidade de vida para nossos pacientes, através de
                profissionais altamente capacitados, atendimentos personalizados,
                além de um ambiente confortável e aconchegante.
              </p>

              <p className="animate-item font-inter text-lg text-chocolate font-light leading-relaxed">
                Aqui na L'Armond, nós pensamos em cada detalhe. A recepção, o
                cheiro, a música, a decoração, o melhor café, a água geladinha —
                é tudo pensado com muito carinho e cuidado para te acolher e fazer
                você se sentir em casa. São detalhes que fazem parte dos nossos
                valores e da nossa cultura.
              </p>
            </div>

            <div className="animate-item mt-8">
              <a
                href="https://api.whatsapp.com/send?phone=5533988011190&text=Olá! Vim pelo site e gostaria de ter um atendimento 😊"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Agende sua consulta
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
