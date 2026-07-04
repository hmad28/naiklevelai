import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { Bell, Menu, Search } from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
};

export function AppShell({
  nav,
  section,
  children,
}: {
  nav: NavItem[];
  section: "Student" | "Admin";
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#071011] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(115deg,#071011_0%,#071011_55%,#10292c_55%,#10292c_78%,#f3ff37_78%,#f3ff37_79%,#071011_79%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:38px_38px]" />
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="relative z-10 hidden border-r border-white/10 bg-black/20 backdrop-blur-xl lg:block">
          <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
            <div className="grid size-10 place-items-center rounded-2xl bg-[#f3ff37] text-sm font-black text-[#071011] shadow-[4px_4px_0_#00f5d4]">
              NL
            </div>
            <div>
              <p className="text-sm font-black">NaikLevel AI</p>
              <p className="text-xs font-bold text-[#00f5d4]">{section} workspace</p>
            </div>
          </div>
          <nav className="space-y-1 p-3">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-black text-white/65 transition hover:bg-[#f3ff37] hover:text-[#071011]"
                >
                  <Icon aria-hidden size={17} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="relative z-10 flex min-w-0 flex-col">
          <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/10 bg-[#071011]/85 px-4 backdrop-blur">
            <button
              className="grid size-10 place-items-center rounded-2xl border border-white/15 text-[#f3ff37] lg:hidden"
              aria-label="Buka menu"
            >
              <Menu aria-hidden size={18} />
            </button>
            <Link href="/" className="font-black lg:hidden">
              NaikLevel AI
            </Link>
            <div className="ml-auto hidden h-11 w-full max-w-sm items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.07] px-4 text-sm font-bold text-white/45 sm:flex">
              <Search aria-hidden size={16} />
              Cari kelas, peserta, pembayaran
            </div>
            <button
              className="grid size-10 place-items-center rounded-2xl border border-white/15 text-[#f3ff37]"
              aria-label="Notifikasi"
            >
              <Bell aria-hidden size={17} />
            </button>
            <div className="hidden items-center gap-2 sm:flex">
              <div className="size-10 rounded-full bg-[#00f5d4]" />
              <div className="text-sm">
                <p className="font-black">Matt</p>
                <p className="text-xs font-bold text-white/45">{section}</p>
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
