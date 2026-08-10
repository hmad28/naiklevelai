"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import type { MaterialMeta } from "@/lib/materials";
import type { ViewerAccess } from "@/lib/access-types";
import { signOut } from "@/app/auth/actions";
import AccessGate from "./access-gate";

type Block =
  | { type: "heading"; level: number; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; language: string; code: string }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "quote"; text: string };

type ReaderProps = {
  material: MaterialMeta;
  markdown: string;
  materials: MaterialMeta[];
  previous?: MaterialMeta;
  next?: MaterialMeta;
  access: ViewerAccess;
};

export default function LessonReader({ material, markdown, materials, previous, next, access }: ReaderProps) {
  const blocks = useMemo(() => parseMarkdown(markdown), [markdown]);
  const headings = useMemo(() => blocks.filter((block): block is Extract<Block, { type: "heading" }> => block.type === "heading" && block.level >= 2), [blocks]);
  const tocHeadings = useMemo(() => headings.filter((heading) => heading.level === 2), [headings]);
  const tocRef = useRef<HTMLDivElement>(null);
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
      const current = tocHeadings.reduce((active, heading) => {
        const element = document.getElementById(heading.id);
        return element && element.getBoundingClientRect().top <= 170 ? heading.id : active;
      }, tocHeadings[0]?.id ?? "");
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
  }, [tocHeadings]);

  useEffect(() => {
    const container = tocRef.current;
    const active = container?.querySelector<HTMLElement>("a.is-active");
    if (!container || !active) return;
    const top = active.offsetTop;
    const bottom = top + active.offsetHeight;
    if (top < container.scrollTop || bottom > container.scrollTop + container.clientHeight) {
      container.scrollTo({ top: Math.max(0, top - container.clientHeight / 3), behavior: "smooth" });
    }
  }, [activeHeading]);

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
        <AccountControl access={access} returnTo={`/learn/${material.slug}`} />
      </header>

      <div className="learn-shell">
        <aside className={`lesson-sidebar ${menuOpen ? "is-open" : ""}`}>
          <div className="lesson-sidebar-head"><Link href="/learn">← ALL MATERIALS</Link><button onClick={() => setMenuOpen(false)} aria-label="Tutup navigasi">×</button></div>
          <div className="course-identity"><span>FREE STARTER LIBRARY</span><h1>AI Tools<br />Setup.</h1><p>{String(materials.length).padStart(2, "0")} GUIDES · BAHASA INDONESIA</p></div>
          <nav className="material-nav" aria-label="Daftar materi">
            <b>INSTALASI & SETUP</b>
            {materials.map((item) => (
              <Link className={item.slug === material.slug ? "current" : ""} href={`/learn/${item.slug}`} key={item.slug} onClick={() => setMenuOpen(false)}>
                <span>{item.index}</span><div><strong>{item.shortTitle}</strong><small>{item.access === "paid" ? `PREMIUM · ${item.priceLabel}` : item.readTime}</small></div>{item.slug === material.slug && <i />}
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
            <div className="material-hero-actions"><span>{material.readTime}</span><span>{material.access === "paid" ? `PREMIUM · ${material.priceLabel}` : "FREE WITH LOGIN"}</span><span>UPDATED 10 AUG 2026</span><button className={saved ? "saved" : ""} onClick={toggleSaved}>{saved ? "♥ SAVED" : "♡ SAVE GUIDE"}</button></div>
            <div className="material-command"><span>$</span><code>{material.command}</code><CopyButton text={material.command} compact /></div>
          </header>

          <aside className="official-docs-card">
            <div><span>↗</span><div><b>SOURCE / OFFICIAL DOCS</b><p>Materi ini diringkas untuk praktik. Gunakan dokumentasi resmi untuk referensi versi dan fitur terbaru.</p></div></div>
            <a href={material.docsUrl} target="_blank" rel="noreferrer"><span>Buka dokumentasi resmi</span><small>{material.docsLabel}</small><i>↗</i></a>
          </aside>

          <div className={`markdown-content ${access.mode !== "full" ? "has-content-fade" : ""}`}>
            {blocks.map((block, index) => <MarkdownBlock block={block} key={`${block.type}-${index}`} />)}
          </div>

          {access.mode === "full" ? <footer className="lesson-footer material-footer">
            <div className="guide-finished"><span>{done ? "✓" : material.index}</span><div><b>{done ? "GUIDE SELESAI" : "SUDAH SELESAI PRAKTIK?"}</b><p>Progress disimpan di browser ini.</p></div><button className={`complete-button ${done ? "is-done" : ""}`} onClick={toggleDone}>{done ? "MARK AS UNREAD" : "MARK AS COMPLETE ✓"}</button></div>
            <div className="lesson-pager">
              {previous ? <Link href={`/learn/${previous.slug}`}>←<span>PREVIOUS<small>{previous.shortTitle}</small></span></Link> : <span />}
              {next ? <Link href={`/learn/${next.slug}`}><span>NEXT<small>{next.shortTitle}</small></span>→</Link> : <Link href="/"><span>BACK TO<small>Library</small></span>→</Link>}
            </div>
          </footer> : <><div className="reader-fade-bridge" aria-hidden="true"><i /><i /><i /></div><AccessGate material={material} access={access} /></>}
        </article>

        <aside className="toc-sidebar">
          <b>ON THIS PAGE</b>
          <div className="toc-links" ref={tocRef}>
          {tocHeadings.map((heading) => {
            const active = activeHeading === heading.id;
            return <a className={`${heading.level === 3 ? "toc-sub" : ""} ${active ? "is-active" : ""}`} href={`#${heading.id}`} aria-current={active ? "location" : undefined} key={heading.id}><span>{active ? "↗" : ""}</span>{heading.text}</a>;
          })}
          </div>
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

function AccountControl({ access, returnTo }: { access: ViewerAccess; returnTo: string }) {
  if (!access.viewer) return (
    <Link href={`/login?next=${encodeURIComponent(returnTo)}`} className={`profile-button google-profile ${!access.authConfigured ? "is-disabled" : ""}`} aria-label="Buka halaman login dengan Google">G</Link>
  );

  return (
    <details className="viewer-menu">
      <summary aria-label="Buka menu akun">{access.viewer.name.slice(0, 2).toUpperCase()}</summary>
      <div><b>{access.viewer.name}</b><span>{access.viewer.email}</span><form action={signOut}><input type="hidden" name="returnTo" value={returnTo} /><button>LOGOUT →</button></form></div>
    </details>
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
  if (block.type === "callout") return <aside className="doc-callout"><b>{inline(block.title)}</b><p>{inline(block.text)}</p></aside>;
  if (block.type === "quote") return <blockquote className="doc-quote">{inline(block.text)}</blockquote>;
  if (block.type === "table") return <div className="doc-table-wrap"><table className="doc-table"><thead><tr>{block.headers.map((cell) => <th key={cell}>{inline(cell)}</th>)}</tr></thead><tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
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
  text = cleanMarkdownEscapes(text);
  return text.split(/(\[[^\]]+\]\((?:https?:\/\/|\/)[^)]+\)|https?:\/\/[^\s]+|\*\*.*?\*\*|\*[^*]+\*|`.*?`)/g).filter(Boolean).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)]+)\)$/);
    if (link) return <a href={link[2]} target="_blank" rel="noreferrer" key={index}>{link[1]} ↗</a>;
    if (/^https?:\/\//.test(part)) return <a href={part} target="_blank" rel="noreferrer" key={index}>{part} ↗</a>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function parseMarkdown(markdown: string): Block[] {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const chapterStyle = lines.filter((line) => /^#\s+/.test(line)).length > 2;
  let firstTitleSeen = false;
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trimEnd();
    if (!line.trim() || line.trim() === "---" || line.trim() === "*") { index += 1; continue; }
    if (line.startsWith("```")) {
      const language = line.slice(3).trim() || "text";
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith("```")) { code.push(lines[index]); index += 1; }
      blocks.push({ type: "code", language, code: code.join("\n").trimEnd() });
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trimStart().startsWith("|")) { tableLines.push(lines[index].trim()); index += 1; }
      const parsedRows = tableLines.map(parseTableRow);
      const contentRows = parsedRows.filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell.replace(/\\/g, ""))));
      if (contentRows.length === 1 && contentRows[0].length === 1) {
        const parts = contentRows[0][0].split("\u000b").map((part) => part.trim()).filter(Boolean);
        const title = parts[0] ?? "";
        const body = parts.slice(1).join("\n");
        const isCallout = parts.length > 1 && title === title.toUpperCase() && /[A-Z]/.test(title);
        blocks.push(isCallout
          ? { type: "callout", title, text: body }
          : { type: "code", language: "text", code: cleanMarkdownEscapes(parts.join("\n")) });
      } else if (contentRows.length > 0) {
        blocks.push({ type: "table", headers: contentRows[0], rows: contentRows.slice(1) });
      }
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const text = heading[2].replace(/`|\*/g, "").trim();
      let level = heading[1].length;
      if (chapterStyle && level === 1) {
        level = firstTitleSeen ? 2 : 1;
        firstTitleSeen = true;
      } else if (chapterStyle && level === 2) level = 3;
      blocks.push({ type: "heading", level, text, id: slugify(text) });
      index += 1;
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index].trimStart())) {
        const item = lines[index].trim().slice(2).replace(/\s{2}$/, "");
        if (item && item !== "↓") items.push(item);
        index += 1;
      }
      blocks.push({ type: "list", items });
      continue;
    }
    if (line.startsWith("> ")) {
      const quote: string[] = [];
      while (index < lines.length && lines[index].trimStart().startsWith("> ")) { quote.push(lines[index].trim().slice(2)); index += 1; }
      blocks.push({ type: "quote", text: quote.join(" ") });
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

function parseTableRow(line: string) {
  return line.replace(/^\||\|$/g, "").split("|").map((cell) => cleanMarkdownEscapes(cell.trim()));
}

function cleanMarkdownEscapes(value: string) {
  return value.replace(/\\([\\`*{}\[\]()#+\-.!=_>])/g, "$1");
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
