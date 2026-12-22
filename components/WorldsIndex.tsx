'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { WorldItem } from '@/data/profile';

interface WorldsIndexProps {
  worlds: WorldItem[];
}

/**
 * Awwwards-style Interactive Worlds Index:
 * Hover (desktop) or tap (mobile) any discipline to smoothly unveil its
 * framed gallery photograph and story.
 */
export default function WorldsIndex({ worlds }: WorldsIndexProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeWorld = worlds[activeIdx] ?? worlds[0];

  return (
    <section id="worlds" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-14 space-y-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9A6B3E]">
          Disciplines &amp; Pursuits
        </p>
        <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#141413]">
          What I <span className="italic">Build &amp; Curate</span>
        </h2>
      </div>

      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left: Interactive Typographic Index */}
        <div className="lg:col-span-7 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {worlds.map((world, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={world.number}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="group block w-full py-6 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`text-xs font-medium tracking-[0.2em] transition-colors ${
                        isActive ? 'text-[#9A6B3E]' : 'text-[#8C8A83]'
                      }`}
                    >
                      {world.number}
                    </span>
                    <h3
                      className={`font-editorial text-2xl sm:text-4xl transition-all ${
                        isActive
                          ? 'text-[#141413] translate-x-1.5'
                          : 'text-[#5E5D58] group-hover:text-[#141413]'
                      }`}
                    >
                      {world.title}
                    </h3>
                  </div>
                  <span
                    className={`text-sm transition-transform ${
                      isActive ? 'text-[#9A6B3E] translate-x-0.5' : 'text-[#8C8A83]'
                    }`}
                  >
                    →
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden pl-9 pt-2.5"
                    >
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9A6B3E]">
                        {world.subtitle}
                      </p>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#5E5D58]">
                        {world.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        {/* Right: Standalone Framed Editorial Preview */}
        <div className="lg:col-span-5">
          <div className="relative rounded-sm border border-[#141413]/12 bg-white p-3.5 shadow-[0_28px_70px_rgba(20,20,19,0.1)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EFE7]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorld.number}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeWorld.image}
                    alt={activeWorld.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#8C8A83]">
              <span>{activeWorld.number} / {activeWorld.subtitle}</span>
              <span className="text-[#9A6B3E]">●</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
