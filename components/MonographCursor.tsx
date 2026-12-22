'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MonographCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const sx = useSpring(mx, { stiffness: 420, damping: 32, mass: 0.35 });
  const sy = useSpring(my, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>('[data-cursor]');
      setLabel(el?.dataset.cursor || null);
    };

    const onLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mx, my]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2 hidden md:block"
    >
      {label ? (
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-full bg-[#9A6B3E] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-xl whitespace-nowrap"
        >
          {label}
        </motion.div>
      ) : (
        <div className="h-3 w-3 rounded-full border border-[#9A6B3E] bg-[#9A6B3E]/20" />
      )}
    </motion.div>
  );
}
