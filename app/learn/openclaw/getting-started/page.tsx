"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const lessons = [
  { group: "OVERVIEW", items: ["Kenalan dengan OpenClaw"] },
  { group: "GETTING STARTED", items: ["Persiapan device", "Install OpenClaw", "Connect AI provider", "Buat agent pertama"] },
  { group: "YOUR FIRST WORKFLOW", items: ["Jalankan task", "Baca hasil agent", "Perbaiki instruksi"] },
  { group: "NEXT LEVEL", items: ["Tambah tools", "Simpan config", "Troubleshooting", "Next step"] },
];

const searchItems = [
  ["Install OpenClaw", "OpenClaw / Getting started"],
  ["Connect AI provider", "OpenClaw / Configuration"],
  ["Command not found", "Troubleshooting / Installation"],
  ["Buat agent pertama", "OpenClaw / Your first agent"],
];

export default function OpenClawReaderPage() {
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const restoreState = window.setTimeout(() => {
      setDone(localStorage.getItem("nl-openclaw-lesson-2") === "done");
      setSaved(localStorage.getItem("nl-openclaw-saved-2") === "saved");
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
  }, []);

  const toggleDone = () => {
    const value = !done;
    setDone(value);
    localStorage.setItem("nl-openclaw-lesson-2", value ? "done" : "");
  };

  const toggleSaved = () => {
    const value = !saved;
    setSaved(value);
    localStorage.setItem("nl-openclaw-saved-2", value ? "saved" : "");
  };

  const copyCommand = async () => {
    await navigator.clipboard.writeText("npm install -g openclaw");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const filtered = searchItems.filter(([title, parent]) => `${title} ${parent}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="learn-app">
      <header className="learn-header">
        <button className="learn-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka navigasi materi">☰</button>
        <Link href="/" className="learn-brand"><span>NAIKLEVEL</span><b>AI</b><i>↑</i></Link>
        <button className="learn-search" onClick={() => setSearchOpen(true)}><span>⌕ &nbsp;Cari materi, command, error...</span><kbd>⌘ K</kbd></button>
        <div className="learn-progress-top"><span>OPENCLAW</span><div><i style={{ width: done ? "25%" : "17%" }} /></div><b>{done ? "3" : "2"} / 12</b></div>
        <button className="profile-button" aria-label="Buka profil">DP</button>
      </header>

      <div className="learn-shell">
        <aside className={`lesson-sidebar ${menuOpen ? "is-open" : ""}`}>
          <div className="lesson-sidebar-head"><Link href="/">← HOME</Link><button onClick={() => setMenuOpen(false)}>×</button></div>
          <div className="course-identity"><span>LEARNING PATH / 01</span><h1>OpenClaw<br />dari Nol.</h1><p>BEGINNER · 12 LESSONS</p></div>
          <nav aria-label="Daftar lesson">
            {lessons.map((section) => (
              <div className="lesson-group" key={section.group}>
                <b>{section.group}</b>
                {section.items.map((item, index) => {
                  const active = item === "Install OpenClaw";
                  const complete = item === "Kenalan dengan OpenClaw" || item === "Persiapan device" || (active && done);
                  return <button className={active ? "current" : ""} key={item}><span>{complete ? "✓" : String(index + 1).padStart(2, "0")}</span>{item}{active && <i />}</button>;
                })}
              </div>
            ))}
          </nav>
          <div className="sidebar-progress"><span><b>{done ? "25" : "17"}%</b> COMPLETE</span><div><i style={{width: done ? "25%" : "17%"}} /></div></div>
        </aside>
        {menuOpen && <button className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-label="Tutup navigasi" />}

        <article className="lesson-article" id="lesson-content">
          <div className="lesson-breadcrumb"><Link href="/">NAIKLEVELAI</Link><span>/</span><span>OPENCLAW</span><span>/</span><b>INSTALLATION</b></div>
          <header className="lesson-title">
            <div><p>02 / GETTING STARTED</p><h2>Install<br /><em>OpenClaw.</em></h2></div>
            <button className={`save-button ${saved ? "saved" : ""}`} onClick={toggleSaved}>{saved ? "♥ SAVED" : "♡ SAVE LESSON"}</button>
          </header>
          <p className="lesson-intro">Di bagian ini, kita akan memasang OpenClaw secara global supaya command-nya bisa dipanggil dari folder mana pun.</p>

          <div className="lesson-goal"><b>GOAL</b><p>Setelah selesai, command <code>openclaw --version</code> harus bisa berjalan di terminal kamu.</p><span>↗</span></div>

          <LessonSection number="01" title="Cek Node.js">
            <p>OpenClaw berjalan di atas Node.js. Buka Terminal, PowerShell, atau Command Prompt lalu cek versi yang sudah terpasang.</p>
            <CommandBlock command="node --version" output="v24.3.0" onCopy={() => navigator.clipboard.writeText("node --version")} />
            <div className="info-callout"><b>KENAPA INI PERLU?</b><p>Package manager memakai Node.js untuk mengunduh dan menjalankan OpenClaw. Gunakan Node.js versi 20 atau lebih baru.</p></div>
          </LessonSection>

          <LessonSection number="02" title="Install package">
            <p>Jalankan command berikut. Flag <code>-g</code> memasang OpenClaw secara global di device kamu.</p>
            <div className="command-block">
              <div className="command-head"><span>TERMINAL</span><button onClick={copyCommand}>{copied ? "COPIED ✓" : "COPY COMMAND"}</button></div>
              <pre><i>$</i> npm install -g openclaw</pre>
              <div className="command-output"><span>✓</span> added 184 packages in 12s</div>
            </div>
            <figure className="lesson-figure">
              <div className="fake-terminal-shot"><div><span>●</span><span>●</span><span>●</span><b>powershell</b></div><pre><i>PS C:\Users\kamu&gt;</i> npm install -g openclaw{`\n`}npm warn deprecated inflight@1.0.6{`\n`}added 184 packages in 12s{`\n\n`}<strong>PS C:\Users\kamu&gt; _</strong></pre></div>
              <figcaption><span>FIG. 02</span><p>Instalasi selesai tanpa error di PowerShell.</p><button aria-label="Perbesar screenshot">＋ ZOOM</button></figcaption>
            </figure>
          </LessonSection>

          <div className="checkpoint-box"><div><span>✓</span><b>CHECKPOINT</b></div><h3>Pastikan OpenClaw sudah terpasang.</h3><p>Jalankan <code>openclaw --version</code>. Kalau terminal menampilkan nomor versi, kamu aman untuk lanjut.</p><CommandBlock command="openclaw --version" output="openclaw/1.4.2 win32-x64 node-v24.3.0" onCopy={() => navigator.clipboard.writeText("openclaw --version")} /></div>

          <div className="error-box"><b>ERROR? — COMMAND NOT FOUND</b><p>Tutup terminal, buka lagi, lalu ulangi command. Kalau masih gagal, pastikan folder global npm sudah masuk ke PATH.</p><a href="#">Buka troubleshooting →</a></div>

          <footer className="lesson-footer">
            <button className={`complete-button ${done ? "is-done" : ""}`} onClick={toggleDone}>{done ? "✓ LESSON COMPLETE" : "MARK AS COMPLETE ✓"}</button>
            <div className="lesson-pager"><button>←<span>PREVIOUS<small>Persiapan device</small></span></button><button><span>NEXT<small>Connect AI provider</small></span>→</button></div>
          </footer>
        </article>

        <aside className="toc-sidebar">
          <b>ON THIS PAGE</b><a className="active" href="#lesson-content">Installation</a><a href="#step-01">Cek Node.js</a><a href="#step-02">Install package</a><a href="#">Checkpoint</a><a href="#">Troubleshooting</a><hr /><button onClick={toggleSaved}>{saved ? "♥ SAVED" : "♡ SAVE LESSON"}</button><p>LAST UPDATED<br /><b>10 AUG 2026</b></p>
        </aside>
      </div>

      {searchOpen && <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Cari materi"><button className="search-scrim" onClick={() => setSearchOpen(false)} aria-label="Tutup pencarian" /><div className="search-dialog"><div className="search-input"><span>⌕</span><input autoFocus placeholder="Cari: deploy, provider, error..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>ESC</kbd></div><div className="search-results"><b>{query ? "SEARCH RESULTS" : "QUICK LINKS"}</b>{filtered.map(([title,parent]) => <button key={title} onClick={() => setSearchOpen(false)}><span><strong>{title}</strong><small>{parent}</small></span><i>↗</i></button>)}{filtered.length === 0 && <p>Tidak ada materi yang cocok.</p>}</div><footer><span>↑↓ NAVIGATE</span><span>ENTER OPEN</span><span>ESC CLOSE</span></footer></div></div>}
    </div>
  );
}

function LessonSection({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <section className="lesson-section" id={`step-${number}`}><div className="lesson-section-title"><span>{number}</span><h3>{title}</h3></div>{children}</section>;
}

function CommandBlock({ command, output, onCopy }: { command: string; output: string; onCopy: () => void }) {
  return <div className="command-block"><div className="command-head"><span>TERMINAL</span><button onClick={onCopy}>COPY</button></div><pre><i>$</i> {command}</pre><div className="command-output"><span>✓</span> {output}</div></div>;
}
