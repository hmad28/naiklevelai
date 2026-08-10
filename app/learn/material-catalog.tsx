"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { MaterialMeta } from "@/lib/materials";

export default function MaterialCatalog({ materials, locked = false }: { materials: MaterialMeta[]; locked?: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");
  const categories = ["ALL", ...Array.from(new Set(materials.map((item) => item.category)))];
  const visible = useMemo(() => materials.filter((item) => {
    const categoryMatch = category === "ALL" || item.category === category;
    const queryMatch = `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(query.toLowerCase());
    return categoryMatch && queryMatch;
  }), [category, materials, query]);

  return (
    <section className={`catalog-library ${locked ? "is-locked" : ""}`} id="material-catalog">
      <div className="shell">
        <div className="catalog-toolbar" aria-hidden={locked}>
          <div className="catalog-filters" aria-label="Filter kategori">
            {categories.map((item) => <button className={category === item ? "active" : ""} onClick={() => setCategory(item)} disabled={locked} key={item}>{item}</button>)}
          </div>
          <label className="catalog-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari materi..." disabled={locked} /><kbd>{visible.length}</kbd></label>
        </div>

        {visible.length > 0 ? (
          <div className="catalog-grid" aria-hidden={locked}>
            {visible.map((material) => (
              <article className={`catalog-card catalog-${material.accent}`} key={material.slug}>
                <Link className="catalog-card-cover" href={`/learn/${material.slug}`}>
                  <Image src={material.cover} alt={material.coverAlt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                  <span>{material.index}</span>
                  <b className="catalog-access-badge">{material.access === "paid" ? `PREMIUM · ${material.priceLabel}` : "FREE · LOGIN"}</b>
                </Link>
                <div className="catalog-card-body">
                  <div className="catalog-card-meta"><span>{material.category}</span><span>{material.level}</span></div>
                  <Link href={`/learn/${material.slug}`}><h2>{material.title}</h2></Link>
                  <p>{material.description}</p>
                  <div className="catalog-card-actions"><span>{material.readTime}</span><a href={material.docsUrl} target="_blank" rel="noreferrer">OFFICIAL DOCS ↗</a><Link href={`/learn/${material.slug}`} aria-label={`Buka ${material.title}`}>→</Link></div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="catalog-empty"><span>404 / NO MATCH</span><h2>Materinya belum ketemu.</h2><p>Coba kata lain atau tampilkan semua kategori.</p><button onClick={() => { setQuery(""); setCategory("ALL"); }}>RESET FILTER →</button></div>
        )}
        {locked && (
          <div className="catalog-registration-wall">
            <div className="catalog-gate-signal"><i /><span>MEMBER LIBRARY</span></div>
            <span className="catalog-gate-kicker">REGISTRATION WALL / ACCESS 01</span>
            <h2>Lihat semua materi.<br /><em>Simpan progresnya.</em></h2>
            <p>Masuk gratis dengan Google untuk membuka katalog lengkap, mencari guide, dan melanjutkan materi dari akun yang sama.</p>
            <Link className="catalog-gate-login" href="/login?next=/learn"><i>G</i><span>MASUK DENGAN GOOGLE</span><b>→</b></Link>
            <small>Tanpa password baru · Gratis · Kurang dari satu menit</small>
          </div>
        )}
      </div>
    </section>
  );
}
