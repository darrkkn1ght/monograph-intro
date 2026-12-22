'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clientProfile } from '@/data/profile';

const STORAGE_KEY = 'monograph-intro-v3';

/**
 * Dramatic 4-Panel Architectural Louver White-Gallery Entrance (~3.6s, tap to skip):
 * Beat 1: Weighted 3D rotating `TB.` monogram inside precision bronze ring.
 * Beat 2: Towering `TUNDE BALOGUN.` full-bleed name reveal + sweeping bronze hairline.
 * Beat 3: 4 staggered alabaster architectural panels lift cleanly like gallery blinds.
 */
export default function GalleryEntrance() {
  const [phase, setPhase] = useState<'idle' | 'monogram' | 'name' | 'open' | 'done'>('idle');
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const finish = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {}
    document.documentElement.removeAttribute('data-monograph-intro');
    document.body.style.overflow = '';
    setPhase('done');
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(STORAGE_KEY));
    } catch {}

    if (seen) {
      document.documentElement.removeAttribute('data-monograph-intro');
      setPhase('done');
      return;
    }

    document.body.style.overflow = 'hidden';
    setPhase('monogram');

    const t1 = setTimeout(() => setPhase('name'), 1400);
    const t2 = setTimeout(() => {
      document.documentElement.removeAttribute('data-monograph-intro');
      setPhase('open');
    }, 2650);
    const t3 = setTimeout(() => finish(), 3750);

    timersRef.current = [t1, t2, t3];
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'idle' || phase === 'done') return null;

  const isOpening = phase === 'open';

  return (
    <div
      onClick={finish}
      aria-label="Gallery entrance — tap to skip"
      className="fixed inset-0 z-[130] cursor-pointer overflow-hidden select-none"
    >
      {/* 4 Staggered Vertical Alabaster Architectural Louver Panels */}
      <div className="absolute inset-0 grid grid-cols-4">
        {[0, 1, 2, 3].map((col) => (
          <motion.div
            key={col}
            initial={{ y: 0 }}
            animate={{ y: isOpening ? '-100%' : 0 }}
            transition={{
              duration: 0.9,
              delay: isOpening ? col * 0.08 : 0,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full w-full bg-[#F9F8F4] border-r border-[#141413]/[0.06] last:border-r-0"
          />
        ))}
      </div>

      {/* Sweeping Burnished Bronze Center Line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          phase === 'name'
            ? { scaleX: 1, opacity: 0.6 }
            : isOpening
              ? { scaleX: 1, opacity: 0 }
              : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-1/2 left-0 right-0 z-10 h-px bg-[#9A6B3E]"
      />

      {/* Center Stage */}
      <motion.div
        animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 1.05 : 1 }}
        transition={{ duration: 0.35 }}
        className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <AnimatePresence mode="wait">
          {phase === 'monogram' && (
            <motion.div
              key="monogram"
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.35, filter: 'blur(8px)' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center"
              style={{ perspective: '900px' }}
            >
              <motion.svg
                width="200"
                height="200"
                viewBox="0 0 200 200"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="rgba(20,20,19,0.1)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="#9A6B3E"
                  strokeWidth="3"
                  strokeDasharray="130 450"
                  strokeLinecap="round"
                />
              </motion.svg>

              <motion.div
                initial={{ rotateY: -360, scale: 0.7 }}
                animate={{ rotateY: 0, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial text-6xl text-[#141413]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {clientProfile.monogram}
                <span className="text-[#9A6B3E]">.</span>
              </motion.div>
            </motion.div>
          )}

          {phase === 'name' && (
            <motion.div
              key="name"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center space-y-2"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9A6B3E]">
                {clientProfile.cities}
              </p>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="font-poster text-[clamp(3.8rem,14vw,10rem)] leading-[0.86] text-[#141413]"
                >
                  {clientProfile.fullName}
                  <span className="text-[#9A6B3E]">.</span>
                </motion.h1>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <span className="absolute bottom-8 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C8A83]">
          Tap anywhere to skip
        </span>
      </motion.div>
    </div>
  );
}
