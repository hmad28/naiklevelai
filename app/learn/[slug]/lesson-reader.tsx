"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment, useEffect, useMemo, useState } from "react";
import type { MaterialMeta } from "@/lib/materials";

type Block =
  | { type: "heading"; level: number; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; language: string; code: string };

type ReaderProps = {
  material: MaterialMeta;
  markdown: string;
  materials: MaterialMeta[];
  previous?: MaterialMeta;
  next?: MaterialMeta;
};

export default function LessonReader({ material, markdown, materials, previous, next }: ReaderProps) {
  const blocks = useMemo(() => parseMarkdown(markdown), [markdown]);
  const headings = useMemo(() => blocks.filter((block): block is Extract<Block, { type: "heading" }> => block.type === "heading" && block.level >= 2), [blocks]);
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeHeading, setActiveHeading] = useState("");

  useEffect(() => {
    const restoreState = window.setTimeout(() => {
      setDone(localStorage.getItem(`nl-material-${material.slug}`) === "done");
      setSaved(localStorage.getItem(`nl-saved-${material.slug}`) === "saved");
    }, 0);
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.clearTimeout(restoreState);
      window.removeEventListener("keydown", handler);
    };
  }, [material.slug]);

  useEffect(() => {
    let frame = 0;
    const updateActiveHeading = () => {
      const current = headings.reduce((active, heading) => {
        const element = document.getElementById(heading.id);
        return element && element.getBoundingClientRect().top <= 170 ? heading.id : active;
      }, headings[0]?.id ?? "");
      setActiveHeading(current);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveHeading);
    };
    frame = window.requestAnimationFrame(updateActiveHeading);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [headings]);

  const toggleDone = () => {
    const value = !done;
    setDone(value);
    localStorage.setItem(`nl-material-${material.slug}`, value ? "done" : "");
  };

  const toggleSaved = () => {
    const value = !saved;
    setSaved(value);
    localStorage.setItem(`nl-saved-${material.slug}`, value ? "saved" : "");
  };

  const searchResults = useMemo(() => {
    const all = materials.flatMap((item) => [
      { title: item.title, detail: `${item.category} · ${item.readTime}`, href: `/learn/${item.slug}` },
      ...(item.slug === material.slug ? headings.map((heading) => ({ title: heading.text, detail: material.shortTitle, href: `#${heading.id}` })) : []),
    ]);
    return all.filter((item) => `${item.title} ${item.detail}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8);
  }, [headings, material, materials, query]);

  return (
    <div className={`learn-app material-${material.accent}`}>
      <header className="learn-header">
        <button className="learn-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka navigasi materi">☰</button>
        <Link href="/" className="learn-brand"><span>NAIKLEVEL</span><b>AI</b><i>↑</i></Link>
        <button className="learn-search" onClick={() => setSearchOpen(true)} aria-label="Cari materi, command, error..."><span className="search-copy"><i>⌕</i><span>Cari materi, command, error...</span></span><kbd>⌘ K</kbd></button>
        <div className="learn-progress-top"><span>STARTER LIBRARY</span><div><i style={{ width: done ? "100%" : "0%" }} /></div><b>{done ? "READ" : "OPEN"}</b></div>
        <button className="profile-button" aria-label="Buka profil">NL</button>
      </header>

      <div className="learn-shell">
        <aside className={`lesson-sidebar ${menuOpen ? "is-open" : ""}`}>
          <div className="lesson-sidebar-head"><Link href="/learn">← ALL MATERIALS</Link><button onClick={() => setMenuOpen(false)} aria-label="Tutup navigasi">×</button></div>
          <div className="course-identity"><span>FREE STARTER LIBRARY</span><h1>AI Tools<br />Setup.</h1><p>03 GUIDES · BAHASA INDONESIA</p></div>
          <nav className="material-nav" aria-label="Daftar materi">
            <b>INSTALASI & SETUP</b>
            {materials.map((item) => (
              <Link className={item.slug === material.slug ? "current" : ""} href={`/learn/${item.slug}`} key={item.slug} onClick={() => setMenuOpen(false)}>
                <span>{item.index}</span><div><strong>{item.shortTitle}</strong><small>{item.readTime}</small></div>{item.slug === material.slug && <i />}
              </Link>
            ))}
          </nav>
          <div className="sidebar-guide-note"><b>HOW TO USE</b><p>Baca dari atas, copy command, praktikkan, lalu tandai selesai.</p></div>
          <div className="sidebar-progress"><span><b>{done ? "100" : "0"}%</b> THIS GUIDE</span><div><i style={{ width: done ? "100%" : "0%" }} /></div></div>
        </aside>
        {menuOpen && <button className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-label="Tutup navigasi" />}

        <article className="lesson-article" id="lesson-content">
          <div className="lesson-breadcrumb"><Link href="/">NAIKLEVELAI</Link><span>/</span><Link href="/learn">LIBRARY</Link><span>/</span><b>{material.shortTitle.toUpperCase()}</b></div>
          <figure className="material-cover">
            <div className="material-cover-frame">
              <Image src={material.cover} alt={material.coverAlt} fill priority sizes="(max-width: 760px) 100vw, 780px" />
              <span className="material-cover-grid" aria-hidden="true" />
            </div>
            <figcaption><span>FIG. {material.index} / COURSE COVER</span><b>{material.category} · {material.readTime}</b></figcaption>
          </figure>
          <header className="material-hero">
            <div className="material-hero-meta"><span>{material.index}</span><p>{material.category}<br />{material.level}</p></div>
            <h1>{material.title}</h1>
            <p>{material.description}</p>
            <div className="material-hero-actions"><span>{material.readTime}</span><span>UPDATED 10 AUG 2026</span><button className={saved ? "saved" : ""} onClick={toggleSaved}>{saved ? "♥ SAVED" : "♡ SAVE GUIDE"}</button></div>
            <div className="material-command"><span>$</span><code>{material.command}</code><CopyButton text={material.command} compact /></div>
          </header>

          <aside className="official-docs-card">
            <div><span>↗</span><div><b>SOURCE / OFFICIAL DOCS</b><p>Materi ini diringkas untuk praktik. Gunakan dokumentasi resmi untuk referensi versi dan fitur terbaru.</p></div></div>
            <a href={material.docsUrl} target="_blank" rel="noreferrer"><span>Buka dokumentasi resmi</span><small>{material.docsLabel}</small><i>↗</i></a>
          </aside>

          <div className="markdown-content">
            {blocks.map((block, index) => <MarkdownBlock block={block} key={`${block.type}-${index}`} />)}
          </div>

          <footer className="lesson-footer material-footer">
            <div className="guide-finished"><span>{done ? "✓" : material.index}</span><div><b>{done ? "GUIDE SELESAI" : "SUDAH SELESAI PRAKTIK?"}</b><p>Progress disimpan di browser ini.</p></div><button className={`complete-button ${done ? "is-done" : ""}`} onClick={toggleDone}>{done ? "MARK AS UNREAD" : "MARK AS COMPLETE ✓"}</button></div>
            <div className="lesson-pager">
              {previous ? <Link href={`/learn/${previous.slug}`}>←<span>PREVIOUS<small>{previous.shortTitle}</small></span></Link> : <span />}
              {next ? <Link href={`/learn/${next.slug}`}><span>NEXT<small>{next.shortTitle}</small></span>→</Link> : <Link href="/"><span>BACK TO<small>Library</small></span>→</Link>}
            </div>
          </footer>
        </article>

        <aside className="toc-sidebar">
          <b>ON THIS PAGE</b>
          {headings.slice(0, 12).map((heading) => {
            const active = activeHeading === heading.id;
            return <a className={`${heading.level === 3 ? "toc-sub" : ""} ${active ? "is-active" : ""}`} href={`#${heading.id}`} aria-current={active ? "location" : undefined} key={heading.id}><span>{active ? "↗" : ""}</span>{heading.text}</a>;
          })}
          <hr />
          <button onClick={toggleSaved}>{saved ? "♥ SAVED" : "♡ SAVE GUIDE"}</button>
          <p>{material.readTime}<br /><b>LAST UPDATED<br />10 AUG 2026</b></p>
        </aside>
      </div>

      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Cari materi">
          <button className="search-scrim" onClick={() => setSearchOpen(false)} aria-label="Tutup pencarian" />
          <div className="search-dialog">
            <div className="search-input"><span>⌕</span><input autoFocus placeholder="Cari: provider, dashboard, error..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>ESC</kbd></div>
            <div className="search-results"><b>{query ? "SEARCH RESULTS" : "ALL GUIDES"}</b>{searchResults.map((item) => <Link href={item.href} key={`${item.href}-${item.title}`} onClick={() => setSearchOpen(false)}><span><strong>{item.title}</strong><small>{item.detail}</small></span><i>↗</i></Link>)}{searchResults.length === 0 && <p>Tidak ada materi yang cocok.</p>}</div>
            <footer><span>TYPE TO SEARCH</span><span>ENTER OPEN</span><span>ESC CLOSE</span></footer>
          </div>
        </div>
      )}
    </div>
  );
}

function MarkdownBlock({ block }: { block: Block }) {
  if (block.type === "heading") {
    if (block.level === 1) return null;
    if (block.level === 2) return <section className="doc-section-heading" id={block.id}><span>↗</span><h2>{inline(block.text)}</h2></section>;
    return <h3 className="doc-subheading" id={block.id}>{inline(block.text)}</h3>;
  }
  if (block.type === "paragraph") return <p className="doc-paragraph">{inline(block.text)}</p>;
  if (block.type === "list") return <ul className="doc-list">{block.items.map((item) => <li key={item}><span>+</span><p>{inline(item)}</p></li>)}</ul>;
  return <CodeBlock language={block.language} code={block.code} />;
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const command = language !== "text";
  return (
    <div className={`doc-code ${command ? "is-command" : "is-diagram"}`}>
      <div className="doc-code-head"><span>{command ? language.toUpperCase() : "SYSTEM MAP / OUTPUT"}</span><CopyButton text={code} compact /></div>
      <pre>{command && <i>$ </i>}{code}</pre>
    </div>
  );
}

function CopyButton({ text, compact = false }: { text: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };
  return <button className={compact ? "copy-compact" : ""} onClick={copy}>{copied ? "COPIED ✓" : "COPY"}</button>;
}

function inline(text: string) {
  return text.split(/(\*\*.*?\*\*|`.*?`)/g).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function parseMarkdown(markdown: string): Block[] {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trimEnd();
    if (!line.trim() || line.trim() === "---") { index += 1; continue; }
    if (line.startsWith("```")) {
      const language = line.slice(3).trim() || "text";
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith("```")) { code.push(lines[index]); index += 1; }
      blocks.push({ type: "code", language, code: code.join("\n").trimEnd() });
      index += 1;
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const text = heading[2].replace(/`/g, "");
      blocks.push({ type: "heading", level: heading[1].length, text, id: slugify(text) });
      index += 1;
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && lines[index].trimStart().startsWith("- ")) { items.push(lines[index].trim().slice(2)); index += 1; }
      blocks.push({ type: "list", items });
      continue;
    }
    const paragraph = [line.trim()];
    index += 1;
    while (index < lines.length && lines[index].trim() && !lines[index].startsWith("#") && !lines[index].startsWith("```") && !lines[index].trimStart().startsWith("- ") && lines[index].trim() !== "---") {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: "paragraph", text: paragraph.join(" ") });
  }
  return blocks;
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
