import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationOptions {
  y?: number;
  x?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  ease?: string;
  scale?: number;
}

export function useScrollAnimation<T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const {
      y = 30,
      x = 0,
      duration = 0.6,
      delay = 0,
      stagger = 0.1,
      start = 'top 80%',
      ease = 'cubic-bezier(0.16, 1, 0.3, 1)',
      scale,
    } = options;

    const children = element.children.length > 0 ? Array.from(element.children) : [element];

    gsap.set(children, { opacity: 0, y, x, scale: scale ?? 1 });

    const triggers: ScrollTrigger[] = [];

    children.forEach((child, index) => {
      const tween = gsap.to(child, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration,
        delay: delay + index * stagger,
        ease,
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: 'play none none none',
        },
      });
      if (tween.scrollTrigger) {
        triggers.push(tween.scrollTrigger);
      }
    });

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  return ref;
}

export function useFadeIn<T extends HTMLElement>(delay: number = 0) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    gsap.set(element, { opacity: 0, y: 20 });

    const tween = gsap.to(element, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
    };
  }, [delay]);

  return ref;
}
