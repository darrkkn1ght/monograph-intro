'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { clientProfile } from '@/data/profile';
import ScrollPhotoDeck from '@/components/ScrollPhotoDeck';
import WorldsIndex from '@/components/WorldsIndex';

export default function MonographHomePage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(clientProfile.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${clientProfile.contactEmail}`;
    }
  };

  return (
    <div className="paper-grain min-h-screen bg-[#F9F8F4] text-[#141413]">
      {/* =====================================================================
          MINIMAL DECORATIVE HEADER
         ===================================================================== */}
      <header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-[#F9F8F4]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-editorial text-2xl tracking-tight text-[#141413]"
          >
            {clientProfile.monogram}
            <span className="text-[#9A6B3E]">.</span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-[#5E5D58] sm:flex">
            <a href="#about" className="hover:text-[#141413] transition-colors">
              About
            </a>
            <a href="#gallery" className="hover:text-[#141413] transition-colors">
              Plates
            </a>
            <a href="#worlds" className="hover:text-[#141413] transition-colors">
              Pursuits
            </a>
            <a href="#connect" className="hover:text-[#141413] transition-colors">
              Connect
            </a>
          </nav>

          <a
            href="#connect"
            className="rounded-full border border-[#141413]/20 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#141413] transition-colors hover:border-[#9A6B3E] hover:bg-[#9A6B3E] hover:text-white"
          >
            Inquiries
          </a>
        </div>
      </header>

      <main id="top">
        {/* =====================================================================
            01. EDITORIAL HERO — WARM ALABASTER MAGAZINE SPREAD
           ===================================================================== */}
        <section className="relative mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-32">
          {/* Decorative top hairline coordinates */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.26em] text-[#8C8A83]">
            <span>{clientProfile.editionLabel}</span>
            <span className="text-[#9A6B3E]">{clientProfile.cities}</span>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: Bold Modern Pow Introduction */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A6B3E]">
                {clientProfile.headlineRole}
              </p>

              <h1 className="font-poster text-[clamp(3.8rem,12vw,8.8rem)] leading-[0.88] text-[#141413]">
                {clientProfile.firstName}
                <br />
                <span className="text-[#5E5D58]">{clientProfile.lastName}</span>
                <span className="text-[#9A6B3E]">.</span>
              </h1>

              <p className="max-w-xl text-lg sm:text-xl font-medium leading-relaxed text-[#454440]">
                {clientProfile.heroQuote}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-3 rounded-full bg-[#141413] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F9F8F4] transition-colors hover:bg-[#9A6B3E]"
                >
                  <span>Open the Gallery</span>
                  <span>↓</span>
                </a>
                <a
                  href="#connect"
                  className="inline-flex items-center gap-2 rounded-full border border-[#141413]/20 bg-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#141413] transition-colors hover:border-[#9A6B3E] hover:text-[#9A6B3E]"
                >
                  Socials &amp; Contact
                </a>
              </div>
            </div>

            {/* Right: Decorative Framed Standalone Portrait */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-md"
              >
                {/* Subtle offset decorative bronze border behind portrait */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 bottom-4 left-4 border border-[#9A6B3E]/35"
                />
                <div className="relative bg-white p-3 shadow-[0_30px_80px_rgba(20,20,19,0.12)] border border-[#141413]/10">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F1EFE7]">
                    <Image
                      src={clientProfile.heroPortrait}
                      alt={clientProfile.fullName}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 440px"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#8C8A83]">
                    <span>Portrait · {clientProfile.cities}</span>
                    <span className="text-[#9A6B3E]">01</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            02. MANIFESTO & SELECTED VENTURES
           ===================================================================== */}
        <section
          id="about"
          className="border-t border-[var(--hairline)] bg-[#F4F2EA]/70 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-16">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9A6B3E]">
                  The Philosophy
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl leading-[1.02] text-[#141413]">
                  {clientProfile.manifestoLead}
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#5E5D58]">
                {clientProfile.manifestoBody.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            {/* Understated Ventures & Roles Ledger */}
            <div className="grid gap-6 border-t border-[var(--hairline)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
              {clientProfile.ventures.map((v) => (
                <div key={v.name} className="space-y-1">
                  <div className="font-editorial text-2xl text-[#141413]">
                    {v.name}
                  </div>
                  <div className="text-xs text-[#6B6A65]">{v.role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            03. SIGNATURE SCROLL-DRIVEN STACKING & OPENING PHOTO DECK
           ===================================================================== */}
        <ScrollPhotoDeck plates={clientProfile.photoDeck} />

        {/* =====================================================================
            04. INTERACTIVE "WHAT I DO" WORLDS INDEX
           ===================================================================== */}
        <WorldsIndex worlds={clientProfile.worlds} />

        {/* =====================================================================
            05. SOCIAL MEDIA HANDLES & PRIVATE INQUIRIES FINALE
           ===================================================================== */}
        <section
          id="connect"
          className="border-t border-[var(--hairline)] bg-white py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-16">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9A6B3E]">
                  Connect &amp; Follow
                </p>
                <h2 className="font-editorial text-4xl sm:text-6xl leading-[0.95] text-[#141413]">
                  CONNECT &amp;{' '}
                  <span className="text-[#5E5D58]">INQUIRIES</span>
                  <span className="text-[#9A6B3E]">.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="rounded-full bg-[#141413] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F9F8F4] transition-colors hover:bg-[#9A6B3E] cursor-pointer"
                >
                  {copied ? 'Email Copied ✓' : clientProfile.contactEmail}
                </button>
                <a
                  href={clientProfile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#141413]/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#141413] transition-colors hover:border-[#9A6B3E] hover:text-[#9A6B3E]"
                >
                  Direct Message ↗
                </a>
              </div>
            </div>

            {/* Oversized Tactile Social Handles Directory */}
            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {clientProfile.socials.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 py-6 transition-colors hover:bg-[#F9F8F4] sm:grid-cols-12 sm:items-center sm:px-4"
                >
                  <div className="sm:col-span-4 font-editorial text-3xl text-[#141413] group-hover:text-[#9A6B3E] transition-colors">
                    {s.platform}
                  </div>
                  <div className="sm:col-span-4 text-sm font-medium text-[#141413]">
                    {s.handle}
                  </div>
                  <div className="sm:col-span-4 flex items-center justify-between text-xs text-[#6B6A65] sm:justify-end sm:gap-4">
                    <span>{s.note}</span>
                    <span className="text-base text-[#9A6B3E] transition-transform group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          QUIET ARCHIVAL FOOTER
         ===================================================================== */}
      <footer className="border-t border-[var(--hairline)] bg-[#F9F8F4] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-xs text-[#8C8A83] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>
            © {new Date().getFullYear()} {clientProfile.fullName}. All rights reserved.
          </span>
          <span className="uppercase tracking-[0.2em]">
            {clientProfile.cities}
          </span>
        </div>
      </footer>
    </div>
  );
}
