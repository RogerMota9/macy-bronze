import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

export function OpeningCurtain() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  if (!visible || reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.78, delay: 0.12, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center"
      style={{
        background: 'linear-gradient(160deg, #4A1830 0%, #0b0c0f 100%)',
      }}
    >
      <motion.span
        initial={{ opacity: 0.9, y: 0 }}
        animate={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="font-[family-name:var(--font-italiana)] text-3xl sm:text-4xl tracking-wider text-white"
      >
        Macy bronze
      </motion.span>
    </motion.div>
  );
}

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!finePointer.matches) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]')
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reduceMotion]);

  if (!enabled || reduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ease-out ${
          hovering
            ? 'w-11 h-11 -ml-[22px] -mt-[22px] border-[#C2477A] bg-[#C2477A]/12'
            : 'border-[#C2477A]/55 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#C2477A] transition-transform duration-150 ${
          hovering ? 'scale-75' : 'scale-100'
        }`}
      />
    </div>
  );
}

interface CurtainImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  curtainColor?: string;
  priority?: boolean;
}

export function CurtainImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  curtainColor = '#4A1830',
  priority = false,
}: CurtainImageProps) {
  const reduceMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#16181d] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white/85"
          style={{
            background: 'linear-gradient(135deg, #4A1830 0%, #C2477A 100%)',
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-8 h-8 mb-2 opacity-80"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2.2M12 19.3v2.2M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55" />
          </svg>
          <span className="text-xs font-medium">{alt}</span>
        </div>
      )}

      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          style={{ originY: 0, backgroundColor: curtainColor }}
          className="pointer-events-none absolute inset-0 z-10"
        />
      )}
    </div>
  );
}

interface WordTokenProps {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}

function WordToken({ word, progress, start, end }: WordTokenProps) {
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.27em] text-[#16181d]">
      {word}
    </motion.span>
  );
}

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

export function ScrollWordReveal({ text, className = '' }: ScrollWordRevealProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.52'],
  });

  const words = text.split(' ');

  if (reduceMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1.35 / words.length);
        return (
          <WordToken
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </p>
  );
}
