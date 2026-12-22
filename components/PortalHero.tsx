'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { clientProfile } from '@/data/profile';

/**
 * Awwwards-caliber Scroll-Linked Full-Bleed Portal Hero:
 * - At scroll = 0: a tall, crisp vertical portrait window (`clip-path: inset(...)`)
 *   frames the subject's full face & posture cleanly in the center of the alabaster
 *   canvas, flanked cleanly by razor-sharp `TUNDE` (left) and `BALOGUN.` (right)
 *   with zero overlap and zero blurry glow halos.
 * - On scroll: `TUNDE` and `BALOGUN.` part outward while the vertical portrait
 *   window opens smoothly to full-bleed `100vw x 100vh`, unveiling the statement.
 */
export default function PortalHero() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  // Tall vertical window on desktop that expands cleanly to full-bleed 0% inset
  const clipPath = useTransform(
    smooth,
    [0, 0.58],
    ['inset(11% 34% 11% 34% round 8px)', 'inset(0% 0% 0% 0% round 0px)']
  );
  // Subtle inner zoom-out as the window opens
  const imgScale = useTransform(smooth, [0, 0.65, 1], [1.08, 1.0, 1.04]);
  const overlayOpacity = useTransform(smooth, [0.32, 0.65], [0.04, 0.54]);

  // Split headline glides outward cleanly from the pure white margins
  const leftNameX = useTransform(smooth, [0, 0.42], ['0%', '-55%']);
  const rightNameX = useTransform(smooth, [0, 0.42], ['0%', '55%']);
  const headlineOpacity = useTransform(smooth, [0, 0.28, 0.42], [1, 0.9, 0]);

  // Unveiled full-bleed statement
  const introOpacity = useTransform(smooth, [0.48, 0.68, 0.96, 1], [0, 1, 1, 0.9]);
  const introY = useTransform(smooth, [0.48, 0.7], [36, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[230vh] bg-[#F9F8F4] text-[#141413]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Top Metadata Strip */}
        <motion.div
          style={{ opacity: headlineOpacity }}
          className="pointer-events-none absolute top-20 inset-x-0 z-20 mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8C8A83]"
        >
          <span>{clientProfile.editionLabel}</span>
          <span className="text-[#9A6B3E]">{clientProfile.cities}</span>
        </motion.div>

        {/* Desktop: Tall Vertical Clip-Path Portal Window -> Full-Bleed */}
        <motion.div
          style={{ clipPath }}
          className="hidden sm:block relative z-10 h-full w-full overflow-hidden bg-[#141413] will-change-transform"
        >
          <motion.div style={{ scale: imgScale }} className="relative h-full w-full">
            <Image
              src={clientProfile.heroPortrait}
              alt={clientProfile.fullName}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_22%]"
            />
          </motion.div>
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#0D0D0C]"
          />
        </motion.div>

        {/* Mobile: Clean Full-Height Portrait Frame (No awkward desktop clip percentages) */}
        <div className="sm:hidden relative z-10 h-full w-full overflow-hidden bg-[#141413]">
          <Image
            src={clientProfile.heroPortrait}
            alt={clientProfile.fullName}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_18%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
        </div>

        {/* Desktop Split Typography: Cleanly Flanking the Vertical Portrait Window */}
        <motion.div
          style={{ opacity: headlineOpacity }}
          className="pointer-events-none hidden sm:flex absolute inset-x-0 z-20 items-center justify-between px-6 md:px-10 lg:px-14"
        >
          <motion.h1
            style={{ x: leftNameX }}
            className="font-poster text-[clamp(3.6rem,9.2vw,8.6rem)] leading-[0.86] text-[#141413]"
          >
            {clientProfile.firstName}
          </motion.h1>
          <motion.span
            style={{ x: rightNameX }}
            className="font-poster text-[clamp(3.6rem,9.2vw,8.6rem)] leading-[0.86] text-[#141413]"
          >
            {clientProfile.lastName}
            <span className="text-[#9A6B3E]">.</span>
          </motion.span>
        </motion.div>

        {/* Mobile Hero Typography (Cleanly Framed over Lower Gradient) */}
        <motion.div
          style={{ opacity: headlineOpacity }}
          className="sm:hidden pointer-events-none absolute inset-x-0 bottom-20 z-20 px-6 text-center text-white space-y-2"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D8AE82]">
            {clientProfile.headlineRole}
          </p>
          <h1 className="font-poster text-6xl leading-[0.88] text-white">
            {clientProfile.fullName}
            <span className="text-[#C99A6B]">.</span>
          </h1>
        </motion.div>

        {/* Full-Bleed Unveiled Statement (Rises in as Portal Opens) */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-x-0 bottom-14 sm:bottom-20 z-30 mx-auto max-w-4xl px-6 text-center text-[#F9F8F4]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D8AE82]">
            {clientProfile.headlineRole}
          </p>
          <p className="mt-4 font-editorial text-2xl sm:text-4xl md:text-5xl leading-[1.08] text-white">
            {clientProfile.heroQuote}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#gallery"
              data-cursor="EXPLORE ↓"
              className="rounded-full bg-[#F9F8F4] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#141413] transition-colors hover:bg-[#C99A6B] hover:text-white"
            >
              Enter Gallery ↓
            </a>
            <a
              href="#connect"
              className="rounded-full border border-white/35 bg-black/25 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors hover:border-[#C99A6B] hover:text-[#C99A6B]"
            >
              Socials &amp; Inquiries
            </a>
          </div>
        </motion.div>

        {/* Scroll Prompt */}
        <motion.div
          style={{ opacity: headlineOpacity }}
          className="pointer-events-none absolute bottom-5 z-20 flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/80 sm:text-[#5E5D58]"
        >
          <span>Scroll to Enter</span>
          <span className="text-sm text-[#C99A6B] sm:text-[#9A6B3E] animate-bounce">↓</span>
        </motion.div>
      </div>
    </section>
  );
}
