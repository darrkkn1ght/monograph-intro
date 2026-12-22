'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface ScrollManifestoProps {
  lead: string;
  paragraphs: string[];
  ventures: { name: string; role: string }[];
}

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

/**
 * Scroll-linked word-by-word kinetic Manifesto reveal.
 * Each word illuminates from pale stone into deep espresso ink as you scroll.
 */
export default function ScrollManifesto({
  lead,
  paragraphs,
  ventures,
}: ScrollManifestoProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 82%', 'center 42%'],
  });

  const words = lead.split(' ');

  return (
    <section
      id="about"
      ref={ref}
      className="border-t border-[var(--hairline)] bg-[#F4F2EA] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-20">
        <div className="space-y-8">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9A6B3E]">
            01 / The Philosophy
          </p>

          {/* Word-by-word scroll-illuminated monumental statement */}
          <h2 className="font-editorial text-[clamp(2.2rem,5.4vw,4.5rem)] leading-[1.04] text-[#141413] max-w-5xl">
            {words.map((word, idx) => {
              const start = idx / words.length;
              const end = start + 1 / words.length;
              return (
                <Word
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </h2>

          <div className="grid gap-8 pt-4 lg:grid-cols-12">
            <div className="lg:col-span-5 hidden lg:block">
              <div className="h-px w-24 bg-[#9A6B3E] mt-3" />
            </div>
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#5E5D58] sm:text-lg">
              {paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Ventures & Positions Ledger */}
        <div className="grid gap-8 border-t border-[var(--hairline)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {ventures.map((v, idx) => (
            <div key={v.name} className="group space-y-1.5">
              <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9A6B3E]">
                0{idx + 1}
              </div>
              <div className="font-editorial text-2xl text-[#141413] group-hover:text-[#9A6B3E] transition-colors">
                {v.name}
              </div>
              <div className="text-xs leading-relaxed text-[#6B6A65]">{v.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
