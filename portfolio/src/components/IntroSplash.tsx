import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

export type IntroPhase = 'drop' | 'morph' | 'done';

interface IntroSplashProps {
  phase: IntroPhase;
  onMorphStart: () => void;
  onComplete: () => void;
}

interface MorphTarget {
  x: number;
  y: number;
  scale: number;
}

export function IntroSplash({ phase, onMorphStart, onComplete }: IntroSplashProps) {
  const logoRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const [target, setTarget] = useState<MorphTarget | null>(null);

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (phase === 'done') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishOnce();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  useEffect(() => {
    if (phase !== 'drop') return;

    const timer = window.setTimeout(() => {
      const slot = document.querySelector<HTMLElement>('[data-brand-logo-slot]');
      const logoEl = logoRef.current;

      if (slot && logoEl) {
        const slotRect = slot.getBoundingClientRect();
        const logoWidth = logoEl.offsetWidth || 208;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        setTarget({
          x: slotRect.left + slotRect.width / 2 - centerX,
          y: slotRect.top + slotRect.height / 2 - centerY,
          scale: slotRect.width / logoWidth,
        });
      }

      onMorphStart();
    }, 820);

    return () => window.clearTimeout(timer);
  }, [phase, onMorphStart]);

  useEffect(() => {
    if (phase !== 'morph') return;

    const doneTimer = window.setTimeout(() => {
      finishOnce();
    }, 700);

    return () => window.clearTimeout(doneTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (phase === 'done') return null;

  const isMorphing = phase === 'morph' && target !== null;

  return (
    <div
      aria-hidden="true"
      onClick={finishOnce}
      className={`fixed inset-0 z-50 ${phase === 'morph' ? 'pointer-events-none' : 'cursor-pointer'}`}
    >
      {/* Obsidian Curtain fading out to reveal Navbar & Hero */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'morph' ? 0 : 1 }}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-[#09090B]"
      >
        <div className="hero-precision-grid absolute inset-0 opacity-75" />
        <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.035] blur-[120px]" />
      </motion.div>

      {/* Subtle landing shockwave ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{ opacity: [0, 0.38, 0], scale: [0.72, 1.05, 2.05] }}
        transition={{ delay: 0.24, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed left-1/2 top-1/2 -ml-20 -mt-20 h-40 w-40 rounded-full border border-[#FAFAFA]/40 sm:-ml-[104px] sm:-mt-[104px] sm:h-52 sm:w-52"
      />

      {/* Giant AC Minimal Apex Logo morphing into Navbar slot */}
      <motion.div
        ref={logoRef}
        initial={{ x: 0, y: 0, scale: 2.8, opacity: 0, filter: 'blur(12px)' }}
        animate={
          isMorphing
            ? { x: target.x, y: target.y, scale: target.scale, opacity: 1, filter: 'blur(0px)' }
            : { x: 0, y: 0, scale: 1, opacity: 1, filter: 'blur(0px)' }
        }
        transition={
          isMorphing
            ? { duration: 0.68, ease: [0.22, 1, 0.36, 1] }
            : { type: 'spring', stiffness: 220, damping: 22, mass: 1.1 }
        }
        className="pointer-events-none fixed left-1/2 top-1/2 -ml-20 -mt-20 flex h-40 w-40 items-center justify-center text-[#FAFAFA] will-change-transform sm:-ml-[104px] sm:-mt-[104px] sm:h-52 sm:w-52"
      >
        <BrandLogo className="h-full w-full" />
      </motion.div>
    </div>
  );
}
