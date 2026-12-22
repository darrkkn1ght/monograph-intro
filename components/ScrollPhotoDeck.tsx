'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { PhotoPlate } from '@/data/profile';

interface ScrollPhotoDeckProps {
  plates: PhotoPlate[];
}

/**
 * Sweeping Right-to-Left Staggered Gallery Wall.
 * Standalone gallery-framed photographs glide smoothly from right to left
 * across the screen as you scroll, staggered vertically in an architectural
 * rhythm so every image breathes on its own — zero cramped pile.
 */
export default function ScrollPhotoDeck({ plates }: ScrollPhotoDeckProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
  });

  // Sweeps cleanly from right-offset to left across the gallery
  const x = useTransform(smooth, [0, 1], ['8%', '-58%']);
  const bgWordX = useTransform(smooth, [0, 1], ['10%', '-25%']);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative border-y border-[var(--hairline)] bg-white"
    >
      {/* Desktop: Sticky Right-to-Left Sweeping Staggered Gallery */}
      <div className="hidden lg:block" style={{ height: `${plates.length * 75}vh` }}>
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
                Curated Visuals · Scroll to Sweep Across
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
              // Alternate vertical stagger (up / down) like a museum exhibition wall
              const staggerClass = idx % 2 === 0 ? '-translate-y-6' : 'translate-y-8';
              return (
                <article
                  key={plate.id}
                  className={`group w-[480px] shrink-0 transition-transform duration-500 ${staggerClass}`}
                >
                  <div className="relative overflow-hidden bg-[#F4F2EA] p-3.5 shadow-[0_30px_75px_rgba(20,20,19,0.12)] border border-[#141413]/10 transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={plate.image}
                        alt={plate.title}
                        fill
                        sizes="500px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4 px-1">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B3E]">
                        {plate.plate} · {plate.category}
                      </span>
                      <h3 className="mt-1 font-editorial text-2xl text-[#141413]">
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

      {/* Mobile / Tablet: Clean Horizontal Swipeable Staggered Gallery */}
      <div className="px-5 py-20 lg:hidden">
        <div className="mb-8 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6B3E]">
            Swipe Across →
          </p>
          <h2 className="font-editorial text-4xl text-[#141413]">
            THE GALLERY WALL<span className="text-[#9A6B3E]">.</span>
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
          {plates.map((plate) => (
            <article
              key={plate.id}
              className="w-[84vw] max-w-sm shrink-0 snap-start space-y-4"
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
  );
}
