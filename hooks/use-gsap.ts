'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(
  options: { y?: number; duration?: number; delay?: number; stagger?: number } = {}
) {
  const ref = useRef<T>(null);
  const { y = 40, duration = 0.8, delay = 0, stagger = 0.1 } = options;

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const items = ref.current!.querySelectorAll('[data-reveal]');
      if (items.length > 0) {
        gsap.from(items, {
          y,
          opacity: 0,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      } else {
        gsap.from(ref.current, {
          y,
          opacity: 0,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, ref);
    return () => ctx.revert();
  }, [y, duration, delay, stagger]);

  return ref;
}

export function useGsapParallax<T extends HTMLElement = HTMLDivElement>(strength: number = 0.3) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        yPercent: -strength * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [strength]);

  return ref;
}
