import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToTarget(target: string | number) {
  const reduced = prefersReducedMotion();

  if (typeof target === 'number') {
    if (activeLenis && !reduced) {
      activeLenis.scrollTo(target, { duration: 1.05 });
    } else {
      window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
    }
    return;
  }

  const element = document.querySelector(target);
  if (!element) return;

  if (activeLenis && !reduced) {
    activeLenis.scrollTo(element as HTMLElement, { offset: -72, duration: 1.05 });
  } else {
    const top = (element as HTMLElement).getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
  }
}

export function useLenis() {
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    activeLenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }

    rafRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);
}
