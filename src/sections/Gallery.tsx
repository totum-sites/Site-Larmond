import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BeforeAfterPair {
  before: string;
  after: string;
  label: string;
}

const pairs: BeforeAfterPair[] = [
  { before: '/images/antes-1.jpg', after: '/images/depois-1.jpg', label: 'Caso 1' },
  { before: '/images/antes-2.jpg', after: '/images/depois-2.jpg', label: 'Caso 2' },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activePair, setActivePair] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const currentPair = pairs[activePair];

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const container = containerRef.current;
    if (!section || !header || !container) return;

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

    gsap.set(container, { opacity: 0, scale: 0.95 });
    const containerTween = gsap.to(container, {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
    if (containerTween.scrollTrigger) triggers.push(containerTween.scrollTrigger);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const handleMove = useCallback(
    (clientX: number) => {
      const slider = sliderRef.current;
      if (!slider) return;
      const rect = slider.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    },
    []
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      handleMove(e.clientX);
    },
    [handleMove]
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      setIsDragging(true);
      handleMove(e.touches[0].clientX);
    },
    [handleMove]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);
    const handleEnd = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, handleMove]);

  const switchPair = (index: number) => {
    setActivePair(index);
    setSliderPosition(50);
  };

  return (
    <section
      ref={sectionRef}
      id="resultados"
      className="section-padding bg-cream"
    >
      <div className="content-max-width">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12">
          <span className="animate-item label-uppercase block mb-4">
            Resultados
          </span>
          <h2 className="animate-item font-playfair text-[clamp(36px,5vw,56px)] font-normal text-chocolate leading-[1.15] tracking-[-0.01em]">
            Transformações Reais
          </h2>
        </div>

        {/* Before/After Slider */}
        <div ref={containerRef} className="max-w-[900px] mx-auto">
          {/* Pair Selector */}
          <div className="flex justify-center gap-3 mb-6">
            {pairs.map((pair, index) => (
              <button
                key={index}
                onClick={() => switchPair(index)}
                className={`px-5 py-2 rounded-full font-inter text-sm font-medium transition-all duration-300 ${
                  activePair === index
                    ? 'bg-caramel text-cream'
                    : 'bg-caramel/10 text-chocolate hover:bg-caramel/20'
                }`}
              >
                {pair.label}
              </button>
            ))}
          </div>

          <div
            ref={sliderRef}
            className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-image cursor-ew-resize select-none"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            role="slider"
            aria-label="Comparador antes e depois"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={sliderPosition}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                setSliderPosition((p) => Math.max(0, p - 5));
              } else if (e.key === 'ArrowRight') {
                setSliderPosition((p) => Math.min(100, p + 5));
              }
            }}
          >
            {/* After Image (full width) */}
            <div className="absolute inset-0">
              <img
                src={currentPair.after}
                alt="Resultado do tratamento"
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>

            {/* Before Image (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div
                className="absolute inset-0"
                style={{ width: `${100 / (sliderPosition / 100 || 0.01)}%` }}
              >
                <img
                  src={currentPair.before}
                  alt="Antes do tratamento"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>
              {/* Label */}
              <div className="absolute bottom-4 left-4 bg-chocolate/70 text-cream text-xs font-medium px-3 py-1.5 rounded-full">
                Antes
              </div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-caramel cursor-ew-resize"
              style={{
                left: `${sliderPosition}%`,
                transform: 'translateX(-50%)',
              }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-[3px] border-caramel bg-cream/90 flex items-center justify-center shadow-lg">
                <ChevronLeft size={14} className="text-chocolate -mr-1" />
                <ChevronRight size={14} className="text-chocolate -ml-1" />
              </div>
            </div>

            {/* After Label */}
            <div className="absolute bottom-4 right-4 bg-caramel/80 text-cream text-xs font-medium px-3 py-1.5 rounded-full">
              Depois
            </div>
          </div>

          <p className="text-center font-inter text-sm text-taupe mt-4 mb-8">
            Arraste para comparar o antes e depois
          </p>

          {/* CTA Button */}
          <div className="text-center">
            <a
              href="https://www.instagram.com/p/DXfOWVujxx9/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-chocolate text-cream px-8 py-4 rounded-lg font-inter font-medium text-base transition-all duration-300 hover:bg-chocolate/90 hover:-translate-y-0.5"
            >
              <ExternalLink size={18} />
              Outros resultados
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
