import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, LayoutDashboard, LogIn, MessageCircle, ShieldCheck } from "lucide-react";

export function PublicBackdrop() {
  return (
    <>
      <div className="fixed inset-0 -z-20 bg-[linear-gradient(115deg,#071011_0%,#071011_46%,#10292c_46%,#10292c_72%,#ff4d2e_72%,#ff4d2e_73%,#071011_73%)]" />
      <div className="fixed inset-0 -z-10 opacity-[0.17] [background-image:linear-gradient(rgba(255,255,255,.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:38px_38px]" />
    </>
  );
}

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071011]/90 backdrop-blur-xl">
      <div className="flex h-16 w-full items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex shrink-0 items-center gap-3 font-black text-white">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#f3ff37] text-sm text-[#071011] shadow-[4px_4px_0_#00f5d4]">
            NL
          </span>
          <span className="leading-none">
            NaikLevel
            <span className="block text-xs uppercase tracking-[0.22em] text-[#00f5d4]">AI Course</span>
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1 text-sm font-black text-white/65 md:flex">
          <NavItem href="/" label="Katalog" />
          <NavItem href="/#alur" label="Alur" />
          <NavItem href="/#faq" label="FAQ" />
          <NavItem href="/verify/demo-certificate" label="Verify" />
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/dashboard"
            className="hidden h-11 items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-4 text-sm font-black text-white transition hover:border-[#f3ff37] hover:text-[#f3ff37] sm:inline-flex"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <Link
            href="/login"
            className="hidden h-11 items-center gap-2 rounded-2xl border border-white/15 px-4 text-sm font-black text-white/75 transition hover:border-[#00f5d4] hover:text-[#00f5d4] sm:inline-flex"
          >
            <LogIn className="h-4 w-4" />
            Login
          </Link>
          <Link
            href="/register"
            className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#f3ff37] px-4 text-sm font-black text-[#071011] shadow-[4px_4px_0_#ff4d2e] transition hover:-translate-y-0.5 hover:bg-[#00f5d4]"
          >
            Daftar
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#071011]/90 px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_.9fr_.8fr]">
        <div>
          <div className="inline-flex items-center gap-3 font-black">
            <span className="grid size-11 place-items-center rounded-2xl bg-[#f3ff37] text-[#071011] shadow-[4px_4px_0_#00f5d4]">
              NL
            </span>
            <span>
              NaikLevel AI
              <span className="block text-xs uppercase tracking-[0.24em] text-[#00f5d4]">Course Platform</span>
            </span>
          </div>
          <p className="mt-4 max-w-xl text-sm font-semibold leading-7 text-white/58">
            LMS ringan untuk kelas AI: katalog publik, QRIS manual, verifikasi admin,
            progress belajar, dan sertifikat.
          </p>
        </div>

        <FooterGroup
          title="Platform"
          links={[
            ["/", "Katalog kelas"],
            ["/dashboard", "Dashboard member"],
            ["/login?next=/admin", "Admin workspace"],
            ["/verify/demo-certificate", "Verifikasi sertifikat"],
          ]}
        />

        <div>
          <h2 className="text-xs font-black uppercase tracking-[0.24em] text-[#f3ff37]">Kontak</h2>
          <a
            href="https://www.instagram.com/naiklevel.aiofficial/"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-white/15 px-4 py-3 text-sm font-black text-white transition hover:border-[#f3ff37] hover:text-[#f3ff37]"
          >
            <MessageCircle className="h-4 w-4" />
            Instagram NaikLevel
          </a>
          <p className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-white/45">
            <ShieldCheck className="h-4 w-4 text-[#00f5d4]" />
            Payment manual, audit log aktif.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PublicPage({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#071011] text-white">
      <PublicBackdrop />
      <PublicHeader />
      {children}
      <PublicFooter />
    </main>
  );
}

function NavItem({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="rounded-xl px-4 py-2 transition hover:bg-[#f3ff37] hover:text-[#071011]">
      {label}
    </Link>
  );
}

function FooterGroup({ title, links }: { title: string; links: Array<[string, string]> }) {
  return (
    <div>
      <h2 className="text-xs font-black uppercase tracking-[0.24em] text-[#f3ff37]">{title}</h2>
      <div className="mt-4 grid gap-3 text-sm font-black text-white/65">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className="transition hover:text-[#00f5d4]">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
