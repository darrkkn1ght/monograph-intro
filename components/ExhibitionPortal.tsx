'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Second Dramatic Cinema Moment:
 * Pinned Full-Bleed Exhibition Takeover with opposing-direction scrubbing poster text.
 */
export default function ExhibitionPortal() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
  });

  const scale = useTransform(smooth, [0, 0.55, 1], [0.74, 1, 1.06]);
  const topTextX = useTransform(smooth, [0, 1], ['-18%', '18%']);
  const bottomTextX = useTransform(smooth, [0, 1], ['18%', '-18%']);
  const captionOpacity = useTransform(smooth, [0.35, 0.65], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative h-[210vh] bg-[#141413] text-[#F9F8F4]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Expanding Full-Bleed Exhibition Artwork */}
        <motion.div
          style={{ scale }}
          className="relative h-full w-full overflow-hidden will-change-transform"
        >
          <Image
            src="/images/art-exhibition.jpg"
            alt="Stillness in Ochre & Plaster — Contemporary Exhibition"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
        </motion.div>

        {/* Opposing Scrubbing Poster Typography */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 overflow-hidden">
          <motion.div
            style={{ x: topTextX }}
            className="whitespace-nowrap font-poster text-[clamp(4.5rem,14vw,12rem)] leading-[0.85] text-white/90"
          >
            ART · MATERIALITY · FORM
          </motion.div>
          <motion.div
            style={{ x: bottomTextX }}
            className="whitespace-nowrap font-poster text-[clamp(4.5rem,14vw,12rem)] leading-[0.85] text-[#D8AE82]/85"
          >
            ENTERPRISE · CULTURE · LEGACY
          </motion.div>
        </div>

        {/* Bottom Caption */}
        <motion.div
          style={{ opacity: captionOpacity }}
          className="absolute bottom-10 z-20 mx-auto max-w-xl px-6 text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8AE82]">
            Exhibition Feature · Stillness in Ochre &amp; Plaster
          </p>
        </motion.div>
      </div>
    </section>
  );
}
