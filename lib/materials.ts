export type MaterialMeta = {
  slug: "9router" | "openclaw" | "hermes" | "build-your-ai-stack";
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  level: string;
  readTime: string;
  accent: "lime" | "teal" | "coral";
  command: string;
  cover: string;
  coverAlt: string;
  docsUrl: string;
  docsLabel: string;
  access: "login" | "paid";
  priceLabel?: string;
};

export const materials: MaterialMeta[] = [
  {
    slug: "9router",
    index: "01",
    title: "Instalasi & Setup 9Router",
    shortTitle: "9Router",
    description: "Satu gateway lokal untuk menghubungkan AI coding tools ke banyak provider dan model.",
    category: "AI ROUTER",
    level: "BEGINNER",
    readTime: "12 MIN READ",
    accent: "lime",
    command: "npm install -g 9router",
    cover: "/course-covers/9router.png",
    coverAlt: "Cover panduan instalasi dan setup 9Router berwarna oranye",
    docsUrl: "https://github.com/decolua/9router#readme",
    docsLabel: "github.com/decolua/9router",
    access: "login",
  },
  {
    slug: "openclaw",
    index: "02",
    title: "Instalasi & Setup OpenClaw",
    shortTitle: "OpenClaw",
    description: "Pasang personal AI assistant dengan tools, memory, skills, channel, dan automation.",
    category: "AI AGENT",
    level: "BEGINNER",
    readTime: "14 MIN READ",
    accent: "teal",
    command: "openclaw status",
    cover: "/course-covers/openclaw.png",
    coverAlt: "Cover panduan instalasi dan setup OpenClaw berwarna hitam merah",
    docsUrl: "https://docs.openclaw.ai/",
    docsLabel: "docs.openclaw.ai",
    access: "login",
  },
  {
    slug: "hermes",
    index: "03",
    title: "Instalasi & Setup Hermes Agent",
    shortTitle: "Hermes Agent",
    description: "Jalankan open-source AI agent dari Nous Research di Windows atau Linux.",
    category: "AI AGENT",
    level: "BEGINNER",
    readTime: "13 MIN READ",
    accent: "coral",
    command: "hermes setup --portal",
    cover: "/course-covers/hermes.png",
    coverAlt: "Cover panduan instalasi dan setup Hermes Agent berwarna biru",
    docsUrl: "https://hermes-agent.nousresearch.com/docs",
    docsLabel: "hermes-agent.nousresearch.com/docs",
    access: "login",
  },
  {
    slug: "build-your-ai-stack",
    index: "04",
    title: "Build Your AI Stack — Panduan Praktis Setup AI untuk Kerja & Coding",
    shortTitle: "Build Your AI Stack",
    description: "Bangun workflow AI untuk kerja dan coding: mulai dari provider, 9Router, coding CLI, context, Skills, hingga agent yang aman dipakai.",
    category: "AI WORKFLOW",
    level: "BEGINNER",
    readTime: "20 MIN READ",
    accent: "teal",
    command: "npm install -g 9router",
    cover: "/course-covers/build-your-ai-stack.png",
    coverAlt: "Cover panduan praktis membangun AI stack untuk kerja dan coding",
    docsUrl: "https://github.com/decolua/9router#readme",
    docsLabel: "github.com/decolua/9router",
    access: "paid",
    priceLabel: process.env.NEXT_PUBLIC_AI_STACK_PRICE ?? "Rp49.000",
  },
];

export function getMaterial(slug: string) {
  return materials.find((material) => material.slug === slug);
}

export function getAdjacentMaterial(slug: string) {
  const index = materials.findIndex((material) => material.slug === slug);
  return {
    previous: index > 0 ? materials[index - 1] : undefined,
    next: index >= 0 && index < materials.length - 1 ? materials[index + 1] : undefined,
  };
}
