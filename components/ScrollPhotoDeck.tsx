'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import { PhotoPlate } from '@/data/profile';

interface ScrollPhotoDeckProps {
  plates: PhotoPlate[];
}

/**
 * Sweeping Right-to-Left Staggered Gallery Wall + Interactive Full-Screen Plate Lightbox.
 * Standalone gallery-framed photographs glide smoothly from right to left across the screen
 * as you scroll, and clicking any plate opens a museum-grade lightbox inspector.
 */
export default function ScrollPhotoDeck({ plates }: ScrollPhotoDeckProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
  });

  const x = useTransform(smooth, [0, 1], ['8%', '-58%']);
  const bgWordX = useTransform(smooth, [0, 1], ['10%', '-25%']);

  useEffect(() => {
    if (selectedIdx === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight')
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % plates.length));
      if (e.key === 'ArrowLeft')
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + plates.length) % plates.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedIdx, plates.length]);

  const activePlate = selectedIdx !== null ? plates[selectedIdx] : null;

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative border-y border-[var(--hairline)] bg-white"
      >
        {/* Desktop: Sticky Right-to-Left Sweeping Staggered Gallery */}
        <div className="hidden lg:block" style={{ height: `${plates.length * 76}vh` }}>
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
            {/* Giant Architectural Background Word */}
            <motion.div
              aria-hidden="true"
              style={{ x: bgWordX }}
              className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-poster text-[18rem] leading-none text-[#141413]/[0.035] select-none"
            >
              CURATED WORKS · ARCHIVE · SPACES · VISION
            </motion.div>

            {/* Header */}
            <div className="relative z-10 mx-auto mb-10 flex w-full max-w-6xl items-end justify-between px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6B3E]">
                  02 / Curated Visuals · Click Any Plate to Inspect
                </p>
                <h2 className="mt-1 font-editorial text-5xl text-[#141413]">
                  THE GALLERY WALL<span className="text-[#9A6B3E]">.</span>
                </h2>
              </div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8C8A83]">
                01 — 0{plates.length} · Scroll ↓
              </span>
            </div>

            {/* Sweeping Staggered Photo Track (Right → Left) */}
            <motion.div
              style={{ x }}
              className="relative z-10 flex items-center gap-12 pl-12 pr-32 will-change-transform"
            >
              {plates.map((plate, idx) => {
                const staggerClass = idx % 2 === 0 ? '-translate-y-6' : 'translate-y-8';
                return (
                  <article
                    key={plate.id}
                    onClick={() => setSelectedIdx(idx)}
                    data-cursor="VIEW PLATE ↗"
                    className={`group w-[480px] shrink-0 cursor-pointer transition-transform duration-500 ${staggerClass}`}
                  >
                    <div className="relative overflow-hidden bg-[#F4F2EA] p-3.5 shadow-[0_30px_75px_rgba(20,20,19,0.12)] border border-[#141413]/10 transition-transform duration-500 group-hover:-translate-y-2">
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={plate.image}
                          alt={plate.title}
                          fill
                          sizes="500px"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4 px-1">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B3E]">
                          {plate.plate} · {plate.category}
                        </span>
                        <h3 className="mt-1 font-editorial text-2xl text-[#141413] group-hover:text-[#9A6B3E] transition-colors">
                          {plate.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5E5D58] line-clamp-2">
                          {plate.caption}
                        </p>
                      </div>
                      <span className="font-poster text-2xl text-[#141413]/25">
                        {plate.year}
                      </span>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Mobile / Tablet: Clean Horizontal Swipeable Gallery + Tap to Inspect */}
        <div className="px-5 py-20 lg:hidden">
          <div className="mb-8 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6B3E]">
              Swipe Across · Tap to Expand
            </p>
            <h2 className="font-editorial text-4xl text-[#141413]">
              THE GALLERY WALL<span className="text-[#9A6B3E]">.</span>
            </h2>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {plates.map((plate, idx) => (
              <article
                key={plate.id}
                onClick={() => setSelectedIdx(idx)}
                className="w-[84vw] max-w-sm shrink-0 snap-start space-y-4 cursor-pointer"
              >
                <div className="bg-[#F4F2EA] p-2.5 shadow-[0_20px_50px_rgba(20,20,19,0.1)] border border-[#141413]/10">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={plate.image}
                      alt={plate.title}
                      fill
                      sizes="85vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A6B3E]">
                    {plate.plate} · {plate.year}
                  </div>
                  <h3 className="font-editorial text-2xl text-[#141413]">
                    {plate.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#5E5D58]">
                    {plate.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Museum Plate Lightbox Modal */}
      <AnimatePresence>
        {activePlate && selectedIdx !== null && (
          <motion.div
            key="plate-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[140] flex items-center justify-center bg-[#121210]/92 p-4 sm:p-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activePlate.title}
          >
            <motion.div
              initial={{ scale: 0.94, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden bg-[#F9F8F4] text-[#141413] shadow-2xl"
            >
              {/* Top Lightbox Bar */}
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-3.5 text-xs">
                <span className="font-semibold uppercase tracking-[0.2em] text-[#9A6B3E]">
                  {activePlate.plate} · {activePlate.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  className="rounded-full border border-black/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
                >
                  Close ✕
                </button>
              </div>

              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-8 bg-[#ECEAE2] p-4 sm:p-6">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={activePlate.image}
                      alt={activePlate.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 760px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8 space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-editorial text-3xl leading-tight text-[#141413]">
                      {activePlate.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5E5D58]">
                      {activePlate.caption}
                    </p>
                    <div className="space-y-2 border-t border-black/10 pt-4 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#8C8A83]">Location</span>
                        <span className="font-medium text-[#141413]">
                          {activePlate.location}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8C8A83]">Year</span>
                        <span className="font-medium text-[#141413]">
                          {activePlate.year}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8C8A83]">Index</span>
                        <span className="font-medium text-[#141413]">
                          0{selectedIdx + 1} / 0{plates.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIdx((selectedIdx - 1 + plates.length) % plates.length)
                      }
                      className="text-xs font-semibold uppercase tracking-wider text-[#141413] hover:text-[#9A6B3E] cursor-pointer"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIdx((selectedIdx + 1) % plates.length)}
                      className="text-xs font-semibold uppercase tracking-wider text-[#141413] hover:text-[#9A6B3E] cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
