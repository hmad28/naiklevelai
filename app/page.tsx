import Link from "next/link";
import Image from "next/image";
import { materials } from "@/lib/materials";

const Arrow = () => <span aria-hidden="true">↗</span>;

const paths = [
  {
    number: "01",
    eyebrow: "START HERE",
    title: "AI Fundamentals",
    description: "Pakai AI dengan benar sebelum masuk ke workflow yang lebih advanced.",
    meta: "06 GUIDES · BEGINNER",
    className: "path-basics",
  },
  {
    number: "02",
    eyebrow: "MOST POPULAR",
    title: "AI Agent",
    description: "Dari chatbot ke agent yang benar-benar bisa mengerjakan task.",
    meta: "12 LESSONS · INTERMEDIATE",
    className: "path-agent",
  },
  {
    number: "03",
    eyebrow: "BUILD & SHIP",
    title: "Build with AI",
    description: "AI-assisted development untuk website, aplikasi, dan software.",
    meta: "08 GUIDES · ALL LEVELS",
    className: "path-build",
  },
  {
    number: "04",
    eyebrow: "COMING NEXT",
    title: "AI Security",
    description: "Research, recon, workflow security, dan reporting yang lebih cepat.",
    meta: "WAITLIST OPEN",
    className: "path-security",
  },
];

const library = [
  { type: "AI ROUTER", title: "Instalasi & Setup 9Router", meta: "12 MIN READ", color: "teal", href: "/learn/9router", cover: "/course-covers/9router.png", alt: "Cover panduan 9Router" },
  { type: "AI AGENT", title: "Instalasi & Setup OpenClaw", meta: "14 MIN READ", color: "blue", href: "/learn/openclaw", cover: "/course-covers/openclaw.png", alt: "Cover panduan OpenClaw" },
  { type: "AI AGENT", title: "Instalasi & Setup Hermes", meta: "13 MIN READ", color: "coral", href: "/learn/hermes", cover: "/course-covers/hermes.png", alt: "Cover panduan Hermes Agent" },
];

export default function HomePage() {
  return (
    <main id="main-content">
      <a className="skip-link" href="#main-content">Lewati ke konten</a>

      <header className="site-header">
        <Link href="/" className="brand" aria-label="NaikLevelAI home">
          <span>NAIKLEVEL</span><b>AI</b><i>↑</i>
        </Link>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          <a href="#paths">Learning paths</a>
          <Link href="/learn">Library</Link>
          <a href="#how">Cara belajar</a>
        </nav>
        <div className="nav-actions">
          <Link className="text-link" href="/login?next=/learn">Masuk</Link>
          <Link className="button button-lime button-small" href="/learn">
            Mulai belajar <Arrow />
          </Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Buka menu">MENU</summary>
          <nav>
            <a href="#paths">Learning paths</a>
            <Link href="/learn">Library</Link>
            <a href="#how">Cara belajar</a>
            <Link href="/login?next=/learn">Masuk</Link>
            <Link href="/learn">Mulai belajar ↗</Link>
          </nav>
        </details>
      </header>

      <section className="hero dark-grid">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="coordinates" aria-hidden="true">X:021&nbsp;&nbsp;Y:084</div>
        <div className="hero-content shell">
          <div className="hero-copy reveal">
            <p className="kicker"><span>↑</span> PRACTICAL AI LEARNING PLATFORM</p>
            <h1>Belajar AI.<br /><em>Langsung</em> Dipakai.</h1>
            <p className="hero-lead">
              Panduan step-by-step menggunakan AI, agent, automation, dan tools modern untuk kerja nyata—tanpa duduk berjam-jam nonton video.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href="#paths">Explore learning paths <Arrow /></a>
              <Link className="button-link" href="/learn/9router">Baca materi gratis <span>→</span></Link>
            </div>
            <div className="micro-proof">
              <span className="pulse-dot" />
              Materi pertama sudah bisa dibaca gratis
            </div>
          </div>

          <div className="hero-stack reveal reveal-delay" aria-label="Preview course OpenClaw">
            <div className="stack-sheet stack-coral" />
            <div className="stack-sheet stack-lime" />
            <div className="course-window">
              <div className="window-bar">
                <div className="window-dots"><span /><span /><span /></div>
                <span>NAIKLEVEL / LESSON 01</span>
                <span className="window-signal">● LIVE</span>
              </div>
              <div className="window-body">
                <div className="course-sidebar">
                  <strong>OPENCLAW</strong>
                  <small>GETTING STARTED</small>
                  <p className="done">✓ &nbsp;Introduction</p>
                  <p className="active">↗ &nbsp;Install OpenClaw</p>
                  <p>○ &nbsp;Connect provider</p>
                  <p>○ &nbsp;Your first agent</p>
                </div>
                <div className="course-main">
                  <small>01 / INSTALLATION</small>
                  <h2>Build your first<br />AI agent.</h2>
                  <div className="terminal">
                    <div><span>$</span> openclaw init</div>
                    <p>✓ environment detected</p>
                    <p>✓ config created</p>
                    <p className="cursor-line">_</p>
                  </div>
                  <div className="window-progress"><span /></div>
                  <div className="course-foot"><b>1 / 3 GUIDES</b><b>CONTINUE →</b></div>
                </div>
              </div>
            </div>
            <div className="floating-note">NO 4-HOUR<br />WEBINAR.</div>
          </div>
        </div>
        <div className="hero-ticker" aria-hidden="true">
          <div className="ticker-track">
            <span>LEARN ↑ BUILD ↑ AUTOMATE ↑ SHIP ↑ REPEAT ↑</span>
            <span>LEARN ↑ BUILD ↑ AUTOMATE ↑ SHIP ↑ REPEAT ↑</span>
            <span>LEARN ↑ BUILD ↑ AUTOMATE ↑ SHIP ↑ REPEAT ↑</span>
            <span>LEARN ↑ BUILD ↑ AUTOMATE ↑ SHIP ↑ REPEAT ↑</span>
          </div>
        </div>
      </section>

      <section className="manifesto section-pad">
        <div className="shell manifesto-grid">
          <p className="section-index">01 — FORMAT</p>
          <div>
            <h2>Bukan kelas 4 jam.<br />Bukan webinar.<br /><em>Bukan teori panjang.</em></h2>
            <p className="manifesto-note">Format teks bukan kekurangan. Ini cara belajar yang bisa dicari, dicoba, dan dibuka lagi saat dibutuhkan.</p>
          </div>
        </div>
        <div className="shell process-banner">
          <span>BACA</span><b>→</b><span>COBA</span><b>→</b><span>ERROR</span><b>→</b><span>FIX</span><b>→</b><span>LANJUT</span>
        </div>
      </section>

      <section className="paths-section section-pad" id="paths">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="kicker dark-kicker"><span>↑</span> PILIH JALUR BELAJAR</p>
              <h2>Belajar lewat jalur,<br /><em>bukan playlist.</em></h2>
            </div>
            <p>Mulai dari tujuan kerja kamu. Tiap path berisi materi pendek, praktik, checkpoint, dan solusi error yang umum terjadi.</p>
          </div>
          <div className="paths-grid">
            {paths.map((path) => (
              <article className={`path-card ${path.className}`} key={path.number}>
                <div className="path-top"><span>{path.number}</span><b>{path.eyebrow}</b></div>
                <div>
                  <h3>{path.title}</h3>
                  <p>{path.description}</p>
                </div>
                <div className="path-bottom"><span>{path.meta}</span><Arrow /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section section-pad">
        <div className="shell">
          <div className="featured-card dark-grid">
            <div className="featured-copy">
              <p className="kicker"><span>02</span> FEATURED PATH / AGENT</p>
              <h2>OPENCLAW<br /><em>dari Nol.</em></h2>
              <p>Setup environment, hubungkan model AI, buat agent pertama, lalu jalankan workflow nyata—dijelaskan dalam Bahasa Indonesia.</p>
              <div className="feature-meta"><span>BEGINNER FRIENDLY</span><span>14 MIN READ</span><span>FULL SETUP GUIDE</span></div>
              <Link className="button button-lime" href="/learn/openclaw">Mulai materi gratis <Arrow /></Link>
            </div>
            <div className="featured-art">
              <div className="code-card code-back"><span>CONFIG.JSON</span><pre>{`{\n  "agent": "ready"\n}`}</pre></div>
              <div className="code-card code-front">
                <div className="code-title"><span>TERMINAL</span><b>COPY</b></div>
                <pre><i>$</i> npm install -g openclaw{`\n\n`}<strong>✓ package installed</strong>{`\n`}<strong>✓ ready to initialize</strong></pre>
              </div>
              <div className="status-stamp">READY<br /><small>TO BUILD</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="reader-preview section-pad">
        <div className="reader-watermark" aria-hidden="true">PRACTICAL DOCUMENTATION</div>
        <div className="shell">
          <div className="section-heading reader-heading">
            <div>
              <p className="kicker dark-kicker"><span>↑</span> ACTUAL LEARNING EXPERIENCE</p>
              <h2>Dokumentasi yang<br /><em>dibuat untuk belajar.</em></h2>
            </div>
            <p>Bukan thumbnail course. Kamu langsung melihat command, alasan di baliknya, screenshot, checkpoint, dan jalan keluar ketika error.</p>
          </div>
          <ReaderMockup />
        </div>
      </section>

      <section className="how-section section-pad" id="how">
        <div className="shell">
          <div className="how-title">
            <p className="section-index">03 — CARA KERJA</p>
            <h2>READ → FOLLOW<br />BUILD → KEEP</h2>
          </div>
          <div className="how-grid">
            <article className="how-read"><b>01</b><h3>READ</h3><p>Materi pendek yang langsung ke inti.</p></article>
            <article className="how-follow"><b>02</b><h3>FOLLOW</h3><p>Ikuti command dan screenshot step-by-step.</p></article>
            <article className="how-build"><b>03</b><h3>BUILD</h3><p>Praktik langsung di device sendiri.</p></article>
            <article className="how-keep"><b>04</b><h3>KEEP</h3><p>Cari dan buka lagi kapan pun dibutuhkan.</p></article>
          </div>
        </div>
      </section>

      <section className="library-section section-pad" id="library">
        <div className="shell">
          <div className="section-heading">
            <div><p className="kicker dark-kicker"><span>↑</span> THE LIBRARY</p><h2>Materi yang tumbuh<br /><em>bareng tools-nya.</em></h2></div>
            <p>Guide, learning path, dan template yang diperbarui ketika cara kerja tool berubah.</p>
          </div>
          <div className="library-grid">
            {library.map((item) => <LibraryCard key={item.title} {...item} />)}
          </div>
          <div className="library-foot"><span>{String(materials.length).padStart(2, "0")} MATERIALS AVAILABLE</span><Link href="/learn">Lihat semua materi →</Link></div>
        </div>
      </section>

      <section className="quote-section">
        <div className="quote-pattern" />
        <div className="shell quote-content">
          <p>“Gue bikin ini buat orang yang lebih suka <em>langsung nyoba</em> daripada nonton orang lain nyoba.”</p>
          <span>— NAIKLEVELAI / BUILD NOTE 001</span>
        </div>
      </section>

      <section className="final-cta section-pad" id="notify">
        <div className="shell">
          <div className="cta-card dark-grid">
            <div>
              <p className="kicker"><span>↑</span> START WITH OPENCLAW</p>
              <h2>Siap buat<br /><em>naik level?</em></h2>
              <p>Mulai dari materi gratis. Buka reader, ikuti langkahnya, dan bikin agent pertama kamu jalan.</p>
              <Link className="button button-lime" href="/learn/9router">Buka materi pertama <Arrow /></Link>
            </div>
            <div className="cta-terminal">
              <div className="window-bar"><span>YOUR PROGRESS</span><span>03 / 12</span></div>
              <div className="cta-terminal-body">
                <span>OPENCLAW PATH</span>
                <strong>25%</strong>
                <div><i /></div>
                <p>NEXT: CONNECT AI PROVIDER →</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer dark-grid">
        <div className="shell footer-top">
          <div><Link href="/" className="brand footer-brand"><span>NAIKLEVEL</span><b>AI</b><i>↑</i></Link><p>Practical AI knowledge platform.<br />Belajar. Bikin. Naik level.</p></div>
          <div className="footer-links"><div><b>EXPLORE</b><a href="#paths">Learning paths</a><Link href="/learn">Semua materi</Link><Link href="/learn/openclaw">OpenClaw</Link></div><div><b>CONNECT</b><a href="https://www.instagram.com/naiklevel.aiofficial/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="mailto:hello@naiklevel.ai">Email ↗</a></div></div>
        </div>
        <div className="shell footer-bottom"><span>© 2026 NAIKLEVELAI</span><span>PRIVACY · TERMS</span></div>
        <div className="footer-word" aria-hidden="true">NAIKLEVEL↑</div>
      </footer>
    </main>
  );
}

function ReaderMockup() {
  return (
    <div className="reader-window">
      <div className="reader-topbar"><span className="reader-logo">NL↑</span><span className="fake-search">⌘ &nbsp; Cari materi, command, error...</span><span className="reader-user">DP</span></div>
      <div className="reader-layout">
        <aside className="reader-nav"><b>OPENCLAW SETUP</b><small>ON THIS GUIDE</small><span className="complete">✓ &nbsp;Apa itu OpenClaw</span><span className="active">02 &nbsp;Instalasi Windows</span><span>03 &nbsp;Instalasi Linux</span><span>04 &nbsp;Setup pertama</span><span>05 &nbsp;Troubleshooting</span><div className="reader-mini-progress"><i /><small>READING GUIDE 02</small></div></aside>
        <article className="reader-content"><small>02 / INSTALLATION</small><h3>Install OpenClaw</h3><p>Sebelum mulai, pastikan Node.js sudah terpasang di perangkat kamu.</p><div className="goal-box"><b>GOAL</b><span>OpenClaw terpasang dan siap diinisialisasi.</span></div><h4>01 — CHECK NODE</h4><div className="reader-code"><div><span>TERMINAL</span><button>COPY</button></div><pre><i>$</i> node --version{`\n`}<strong>v24.3.0</strong></pre></div><div className="checkpoint"><b>✓ CHECKPOINT</b><p>Kalau terminal menampilkan nomor versi, environment kamu sudah siap.</p></div></article>
        <aside className="reader-toc"><b>ON THIS PAGE</b><a className="current">Requirements</a><a>Check Node</a><a>Installation</a><a>Testing</a><a>Next step</a><hr /><span>♡ SAVE LESSON</span></aside>
      </div>
    </div>
  );
}

function LibraryCard({ type, title, meta, color, href, cover, alt }: { type: string; title: string; meta: string; color: string; href: string; cover: string; alt: string }) {
  return (
    <Link className="library-card" href={href}>
      <div className={`library-art has-cover art-${color}`}>
        <Image className="library-cover-image" src={cover} alt={alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 34vw" />
        <span className="cover-scanline" aria-hidden="true" />
        <b className="art-label">{type}</b>
      </div>
      <div className="library-info"><span>{type}</span><h3>{title}</h3><div><b>{meta}</b><Arrow /></div></div>
    </Link>
  );
}
