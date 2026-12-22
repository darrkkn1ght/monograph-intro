'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clientProfile } from '@/data/profile';

const STORAGE_KEY = 'monograph-intro-v2';

/**
 * Bold, modern white-gallery entrance:
 * Rotating monogram ring -> Big sculptural name reveal -> Left/Right doors part open.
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

    const t1 = setTimeout(() => setPhase('name'), 1200);
    const t2 = setTimeout(() => {
      document.documentElement.removeAttribute('data-monograph-intro');
      setPhase('open');
    }, 2500);
    const t3 = setTimeout(() => finish(), 3450);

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
      aria-label="Gallery entrance — tap to enter"
      className="fixed inset-0 z-[130] cursor-pointer overflow-hidden select-none"
    >
      {/* Left & Right White Gallery Doors */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isOpening ? '-100%' : 0 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#F9F8F4] border-r border-[#9A6B3E]/30"
      />
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isOpening ? '100%' : 0 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#F9F8F4] border-l border-[#9A6B3E]/30"
      />

      {/* Center Stage */}
      <motion.div
        animate={{ opacity: isOpening ? 0 : 1 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <AnimatePresence mode="wait">
          {phase === 'monogram' && (
            <motion.div
              key="monogram"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-40 w-40 items-center justify-center rounded-full border-2 border-[#141413]/15 bg-white shadow-xl"
            >
              <span className="font-editorial text-5xl text-[#141413]">
                {clientProfile.monogram}
                <span className="text-[#9A6B3E]">.</span>
              </span>
            </motion.div>
          )}

          {phase === 'name' && (
            <motion.div
              key="name"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-center space-y-2"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9A6B3E]">
                {clientProfile.cities}
              </p>
              <h1 className="font-poster text-[clamp(3.6rem,13vw,9rem)] leading-[0.88] text-[#141413]">
                {clientProfile.fullName}
                <span className="text-[#9A6B3E]">.</span>
              </h1>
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
