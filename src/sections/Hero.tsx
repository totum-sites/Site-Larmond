import { useEffect, useRef } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import gsap from 'gsap';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayOffset: number;
  swaySpeed: number;
}

function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const createParticles = () => {
      particles = [];
      const count = Math.min(40, Math.floor(canvas.offsetWidth / 30));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.offsetWidth,
          y: Math.random() * canvas.offsetHeight,
          size: Math.random() * 4 + 2,
          speedY: -(Math.random() * 0.5 + 0.2),
          speedX: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.3 + 0.1,
          swayOffset: Math.random() * Math.PI * 2,
          swaySpeed: Math.random() * 0.02 + 0.01,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.swayOffset += p.swaySpeed;
        p.x += Math.sin(p.swayOffset) * 0.5 + p.speedX;

        if (p.y < -10) {
          p.y = canvas.offsetHeight + 10;
          p.x = Math.random() * canvas.offsetWidth;
        }
        if (p.x < -10) p.x = canvas.offsetWidth + 10;
        if (p.x > canvas.offsetWidth + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 165, 116, ${p.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    createParticles();
    animate();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to(labelRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay: 0.3,
    })
      .to(
        titleRef.current?.querySelectorAll('.title-line') || [],
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
        },
        '-=0.3'
      )
      .to(
        subtitleRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        '-=0.4'
      )
      .to(
        ctaRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
        },
        '-=0.3'
      )
      .to(
        scrollIndicatorRef.current,
        {
          opacity: 1,
          duration: 0.5,
        },
        '-=0.2'
      );

    // Hide scroll indicator on scroll
    const handleScroll = () => {
      if (window.scrollY > 50 && scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, { opacity: 0, duration: 0.3 });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      tl.kill();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pb-16 md:pb-0"
      id="hero"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-recepcao.jpg"
          alt="Ambiente acolhedor da clínica L'Armond Odontologia"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(44,24,16,0.78) 0%, rgba(44,24,16,0.25) 60%, rgba(44,24,16,0.55) 100%)',
          }}
        />
      </div>

      {/* Particles */}
      <ParticlesCanvas />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[900px] mx-auto pt-20">
        <span
          ref={labelRef}
          className="inline-block label-uppercase text-caramel mb-6 opacity-0 translate-y-5"
        >
          Odontologia de Excelência
        </span>

        <h1 ref={titleRef} className="mb-6">
          <span className="title-line block font-playfair text-[clamp(48px,8vw,96px)] font-normal text-cream leading-[1.05] tracking-[-0.02em] opacity-0 translate-y-8">
            Aconchego e Beleza
          </span>
          <span className="title-line block font-playfair text-[clamp(48px,8vw,96px)] font-normal text-cream leading-[1.05] tracking-[-0.02em] opacity-0 translate-y-8">
            para Sorrisos Perfeitos
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="font-inter text-lg md:text-xl text-cream/85 font-light max-w-[600px] mx-auto mb-10 opacity-0 translate-y-5"
        >
          Cuidamos de você com paixão e dedicação há mais de 3 anos. Acolhimento,
          tecnologia e resultados que transformam sorrisos.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 translate-y-4"
        >
          <a
            href="https://api.whatsapp.com/send?phone=5533988011190&text=Olá! Vim pelo site e gostaria de ter um atendimento 😊"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Calendar size={18} />
            Agende Sua Consulta
          </a>
          <a
            href="#clinica"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#clinica')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-outline-light"
          >
            Conheça a Clínica
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0"
      >
        <ChevronDown
          size={28}
          className="text-cream/50 animate-bounce-down"
        />
      </div>
    </section>
  );
}
