import type { Metadata } from "next";
import { Bricolage_Grotesque, Anton, DM_Sans } from "next/font/google";
import "./globals.css";
import { clientProfile } from "@/data/profile";
import GalleryEntrance from "@/components/GalleryEntrance";
import MonographCursor from "@/components/MonographCursor";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const anton = Anton({
  variable: "--font-poster",
  subsets: ["latin"],
  weight: "400",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${clientProfile.fullName} — ${clientProfile.headlineRole}`,
  description: clientProfile.heroQuote,
};

const introInitScript = `
(function() {
  try {
    if (!sessionStorage.getItem('monograph-intro-v2')) {
      document.documentElement.setAttribute('data-monograph-intro', 'active');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
      </head>
      <body className={`${bricolage.variable} ${anton.variable} ${dmSans.variable} min-h-screen antialiased`}>
        <div id="monograph-shield" aria-hidden="true" />
        <GalleryEntrance />
        <MonographCursor />
        {children}
      </body>
    </html>
  );
}
