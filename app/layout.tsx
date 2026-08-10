import type { Metadata } from "next";
import { Archivo_Black, DM_Sans, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL("https://naiklevel.ai"),
  title: "NaikLevelAI — Belajar AI. Langsung Dipakai.",
  description: "Panduan praktis berbahasa Indonesia untuk belajar AI, agent, automation, dan tools modern lewat dokumentasi yang bisa langsung dipraktikkan.",
  openGraph: {
    title: "NaikLevelAI — Belajar AI. Langsung Dipakai.",
    description: "Docs, course, dan playbook praktis untuk kerja bareng AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${display.variable} ${body.variable} ${mono.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
