'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { clientProfile } from '@/data/profile';
import PortalHero from '@/components/PortalHero';
import ScrollManifesto from '@/components/ScrollManifesto';
import ExhibitionPortal from '@/components/ExhibitionPortal';
import ScrollPhotoDeck from '@/components/ScrollPhotoDeck';
import WorldsIndex from '@/components/WorldsIndex';

const recognitionItems = [
  'CONTEMPORARY FINE ART',
  'PRIVATE VENTURES',
  'LAGOS · LONDON',
  'COLLECTOR SALONS',
  'CULTURAL ARCHITECTURE',
  'DESIGN & HOSPITALITY',
];

export default function MonographHomePage() {
  const [copied, setCopied] = useState(false);
  const [clocks, setClocks] = useState('');

  const { scrollYProgress: pageScroll } = useScroll();
  const topBarScale = useSpring(pageScroll, { stiffness: 260, damping: 32 });

  useEffect(() => {
    const updateClocks = () => {
      try {
        const now = new Date();
        const lagos = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        const london = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/London',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setClocks(`LAGOS ${lagos} · LONDON ${london}`);
      } catch {
        setClocks('LAGOS · LONDON');
      }
    };
    updateClocks();
    const id = setInterval(updateClocks, 30000);
    return () => clearInterval(id);
  }, []);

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
      {/* Burnished Bronze Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: topBarScale }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-[#9A6B3E]"
      />

      {/* Architectural Fixed Top Bar + Live Dual-City Clock */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--hairline)] bg-[#F9F8F4]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <a
              href="#top"
              className="font-editorial text-2xl tracking-tight text-[#141413]"
            >
              {clientProfile.monogram}
              <span className="text-[#9A6B3E]">.</span>
            </a>
            {clocks && (
              <span className="hidden border-l border-[var(--hairline)] pl-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8C8A83] md:inline-block">
                {clocks}
              </span>
            )}
          </div>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-[#5E5D58] sm:flex">
            <a href="#about" className="hover:text-[#141413] transition-colors">
              Philosophy
            </a>
            <a href="#gallery" className="hover:text-[#141413] transition-colors">
              Gallery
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
            className="rounded-full bg-[#141413] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F9F8F4] transition-colors hover:bg-[#9A6B3E]"
          >
            Inquiries
          </a>
        </div>
      </header>

      <main id="top">
        {/* 01. AWWWARDS FULL-BLEED PORTAL HERO (Split Name Parts -> Portrait Expands 100vw) */}
        <PortalHero />

        {/* Archival Marquee Strip */}
        <div className="overflow-hidden border-y border-[var(--hairline)] bg-[#141413] py-4 text-[#F9F8F4] select-none">
          <motion.div
            className="flex w-max whitespace-nowrap will-change-transform"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-10 pr-10">
                {recognitionItems.map((item) => (
                  <div key={`${dup}-${item}`} className="flex items-center gap-10">
                    <span className="font-poster text-2xl sm:text-3xl tracking-wide text-[#F9F8F4]">
                      {item}
                    </span>
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#9A6B3E]" />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* 02. WORD-BY-WORD SCROLL-ILLUMINATED MANIFESTO */}
        <ScrollManifesto
          lead={clientProfile.manifestoLead}
          paragraphs={clientProfile.manifestoBody}
          ventures={clientProfile.ventures}
        />

        {/* 03. PINNED FULL-BLEED EXHIBITION TAKEOVER WITH SCRUBBING POSTER TEXT */}
        <ExhibitionPortal />

        {/* 04. SWEEPING RIGHT-TO-LEFT STAGGERED GALLERY WALL + FULL-SCREEN LIGHTBOX */}
        <ScrollPhotoDeck plates={clientProfile.photoDeck} />

        {/* 05. INTERACTIVE "WHAT I DO" WORLDS INDEX */}
        <WorldsIndex worlds={clientProfile.worlds} />

        {/* 06. DARK ESPRESSO COLLECTOR'S FINALE — SOCIALS & PRIVATE INQUIRIES */}
        <section
          id="connect"
          className="relative overflow-hidden bg-[#121210] py-28 text-[#F9F8F4] sm:py-36"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#9A6B3E] opacity-15 blur-[140px]"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 space-y-16">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C99A6B]">
                  04 / Private Inquiries &amp; Channels
                </p>
                <h2 className="font-poster text-5xl sm:text-7xl leading-[0.9] text-[#F9F8F4]">
                  CONNECT &amp;{' '}
                  <span className="text-white/40">COLLABORATE</span>
                  <span className="text-[#C99A6B]">.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY EMAIL"
                  className="rounded-full bg-[#F9F8F4] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#121210] transition-colors hover:bg-[#C99A6B] hover:text-white cursor-pointer"
                >
                  {copied ? 'Email Copied ✓' : clientProfile.contactEmail}
                </button>
                <a
                  href={clientProfile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="MESSAGE ↗"
                  className="rounded-full border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F9F8F4] transition-colors hover:border-[#C99A6B] hover:text-[#C99A6B]"
                >
                  Direct Message ↗
                </a>
              </div>
            </div>

            <div className="divide-y divide-white/12 border-y border-white/12">
              {clientProfile.socials.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN ↗"
                  className="group grid gap-2 py-7 transition-colors hover:bg-white/[0.03] sm:grid-cols-12 sm:items-center sm:px-4"
                >
                  <div className="sm:col-span-4 font-editorial text-3xl text-[#F9F8F4] group-hover:text-[#C99A6B] group-hover:translate-x-1.5 transition-all">
                    {s.platform}
                  </div>
                  <div className="sm:col-span-4 text-sm font-medium text-white/80">
                    {s.handle}
                  </div>
                  <div className="sm:col-span-4 flex items-center justify-between text-xs text-white/50 sm:justify-end sm:gap-4">
                    <span>{s.note}</span>
                    <span className="text-lg text-[#C99A6B] transition-transform group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#121210] py-10 text-white/45">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>
            © {new Date().getFullYear()} {clientProfile.fullName}. All rights reserved.
          </span>
          <span className="uppercase tracking-[0.2em] text-[#C99A6B]">
            {clientProfile.cities}
          </span>
        </div>
      </footer>
    </div>
  );
}
