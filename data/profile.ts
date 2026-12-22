/**
 * ============================================================================
 * SINGLE-FILE CLIENT CONFIGURATION
 * Swap the values below to personalize this introductory site for any client
 * in under 2 minutes — zero layout or component code changes needed.
 * ============================================================================
 */

export interface PhotoPlate {
  id: string;
  plate: string;
  category: string;
  title: string;
  year: string;
  location: string;
  caption: string;
  image: string;
}

export interface WorldItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  url: string;
  note: string;
}

export const clientProfile = {
  // Core Identity (Swap these first!)
  fullName: "Tunde Balogun",
  firstName: "Tunde",
  lastName: "Balogun",
  monogram: "TB",
  editionLabel: "Monograph · Est. 1988",
  headlineRole: "Visual Artist, Entrepreneur & Cultural Builder",
  cities: "Lagos · London",

  // Hero Introduction Statement
  heroQuote:
    "Building at the quiet intersection of contemporary art, private enterprise, and timeless cultural spaces.",
  heroPortrait: "/images/hero-portrait.jpg",

  // Manifesto / About
  manifestoLead:
    "Art gives business a soul; enterprise gives art permanence.",
  manifestoBody: [
    "Across two decades of visual practice and commercial ventures, my work has been guided by a single conviction — that the spaces we inhabit, the objects we collect, and the businesses we build should carry weight long after trends fade.",
    "Whether shaping an exhibition, backing founders, or curating private hospitality and design concepts, every chapter begins with restraint, craft, and deliberate intention.",
  ],

  // Selected Highlights / Ventures Strip
  ventures: [
    { name: "Balogun Studio", role: "Founder · Contemporary Fine Art" },
    { name: "Alabaster Holdings", role: "Managing Partner · Private Ventures" },
    { name: "The Courtyard Lagos", role: "Co-Founder · Culture & Hospitality" },
    { name: "West African Patronage Fund", role: "Board Advisor · Arts & Heritage" },
  ],

  // Scroll-Driven Stacking Photo Deck (Pictures that stack & open on scroll!)
  photoDeck: [
    {
      id: "plate-1",
      plate: "Plate I",
      category: "Fine Art & Exhibitions",
      title: "Stillness in Ochre & Plaster",
      year: "2026",
      location: "Victoria Island, Lagos",
      caption:
        "Large-scale textured pigment and bronze-leaf works exploring architectural silence and West African materiality.",
      image: "/images/art-exhibition.jpg",
    },
    {
      id: "plate-2",
      plate: "Plate II",
      category: "Studio & Craft",
      title: "Notes Before the Form",
      year: "2025",
      location: "Private Studio",
      caption:
        "Daily charcoal studies, ceramic maquettes, and venture blueprints drafted by hand before anything enters production.",
      image: "/images/studio-craft.jpg",
    },
    {
      id: "plate-3",
      plate: "Plate III",
      category: "Hospitality & Spaces",
      title: "The Collector's Courtyard",
      year: "2025",
      location: "Lagos · Mayfair",
      caption:
        "Private architectural lounges and salons designed for conversation, curation, and long-term partnership.",
      image: "/images/venture-space.jpg",
    },
    {
      id: "plate-4",
      plate: "Plate IV",
      category: "The Person",
      title: "Between Canvas & Boardroom",
      year: "2026",
      location: "Portrait Series",
      caption:
        "Bridging artistic intuition with disciplined commercial execution across West Africa and Europe.",
      image: "/images/hero-portrait.jpg",
    },
  ] as PhotoPlate[],

  // Interactive "What I Do" Worlds Index
  worlds: [
    {
      number: "01",
      title: "Visual Art & Commissions",
      subtitle: "Private Collections & Exhibitions",
      description:
        "Mixed-media canvases, bronze-leaf relief studies, and site-specific installations held in private collections across Lagos, London, and Paris.",
      image: "/images/art-exhibition.jpg",
    },
    {
      number: "02",
      title: "Business & Private Ventures",
      subtitle: "Hospitality, Real Estate & Consumer Brands",
      description:
        "Co-founding and investing in enduring physical and cultural businesses — from boutique hospitality spaces to design-led lifestyle enterprises.",
      image: "/images/venture-space.jpg",
    },
    {
      number: "03",
      title: "Creative Direction & Advisory",
      subtitle: "Brand Architecture & Cultural Strategy",
      description:
        "Advising founders, luxury houses, and cultural institutions on visual identity, spatial storytelling, and long-term positioning.",
      image: "/images/studio-craft.jpg",
    },
    {
      number: "04",
      title: "Patronage & Community",
      subtitle: "Mentoring Emerging Artists & Founders",
      description:
        "Hosting intimate collector salons, sponsoring studio residencies, and connecting creative talent with patient capital.",
      image: "/images/hero-portrait.jpg",
    },
  ] as WorldItem[],

  // Social Media Handles & Contact
  contactEmail: "office@tundebalogun.com",
  whatsappUrl: "https://wa.me/2347033501631",
  socials: [
    {
      platform: "Instagram",
      handle: "@tundebalogun.studio",
      url: "https://instagram.com",
      note: "Studio works, exhibitions & daily frames",
    },
    {
      platform: "X (Twitter)",
      handle: "@tundebalogun",
      url: "https://x.com",
      note: "Notes on art, business & building",
    },
    {
      platform: "LinkedIn",
      handle: "Tunde Balogun",
      url: "https://linkedin.com",
      note: "Ventures, advisory & board work",
    },
    {
      platform: "YouTube",
      handle: "Balogun Monograph",
      url: "https://youtube.com",
      note: "Studio films & salon conversations",
    },
  ] as SocialLink[],
};
