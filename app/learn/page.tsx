import type { Metadata } from "next";
import Link from "next/link";
import { materials } from "@/lib/materials";
import MaterialCatalog from "./material-catalog";
import PartnerOffers from "../partner-offers";

export const metadata: Metadata = {
  title: "Semua Materi | NaikLevelAI",
  description: "Kumpulan panduan praktis berbahasa Indonesia untuk setup dan menggunakan AI tools, agent, dan automation.",
};

export default function AllMaterialsPage() {
  return (
    <main className="catalog-page">
      <a className="skip-link" href="#material-catalog">Lewati ke materi</a>
      <header className="catalog-header">
        <Link href="/" className="brand"><span>NAIKLEVEL</span><b>AI</b><i>↑</i></Link>
        <nav aria-label="Navigasi katalog"><Link href="/">Home</Link><a className="active" href="#material-catalog">Semua materi</a></nav>
        <Link className="catalog-header-button" href={`/learn/${materials[0].slug}`}>Mulai dari awal ↗</Link>
      </header>

      <section className="catalog-hero dark-grid">
        <div className="catalog-orb" />
        <div className="shell catalog-hero-grid">
          <div>
            <p className="kicker"><span>↑</span> NAIKLEVELAI / KNOWLEDGE LIBRARY</p>
            <h1>Semua<br /><em>materi.</em></h1>
          </div>
          <div className="catalog-intro">
            <p>Panduan praktis untuk setup, memahami, dan menggunakan AI tools. Dibuat untuk dibaca sambil praktik—bukan ditonton sampai lupa.</p>
            <div><span><b>{String(materials.length).padStart(2, "0")}</b> GUIDES</span><span><b>100%</b> BAHASA INDONESIA</span><span><b>OPEN</b> TO EXPLORE</span></div>
          </div>
        </div>
        <div className="catalog-marquee" aria-hidden="true"><span>INSTALL → CONNECT → TEST → FIX → USE →</span><span>INSTALL → CONNECT → TEST → FIX → USE →</span></div>
      </section>

      <MaterialCatalog materials={materials} />

      <PartnerOffers />

      <section className="catalog-next shell">
        <div><span>LIBRARY STATUS / GROWING</span><h2>Materi baru akan<br /><em>terus ditambah.</em></h2></div>
        <p>Struktur katalog ini membaca satu sumber data. Saat guide baru ditambahkan, card, kategori, search, dan jumlah materi ikut diperbarui otomatis.</p>
      </section>

      <footer className="catalog-footer dark-grid">
        <div className="shell"><Link href="/" className="brand"><span>NAIKLEVEL</span><b>AI</b><i>↑</i></Link><p>Belajar AI. Langsung dipakai.</p><span>© 2026 / KEEP LEARNING ↑</span></div>
      </footer>
    </main>
  );
}
