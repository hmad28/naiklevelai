import type { ReactNode } from "react";
import { ArrowRight, LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";
import { PublicBackdrop, PublicFooter, PublicHeader } from "@/components/public-shell";

export function AuthForm({
  title,
  description,
  actionLabel,
  footer,
  showName = false,
  emailOnly = false,
}: {
  title: string;
  description: string;
  actionLabel: string;
  footer: ReactNode;
  showName?: boolean;
  emailOnly?: boolean;
}) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#071011] text-white">
      <PublicBackdrop />
      <PublicHeader />

      <div className="grid min-h-[calc(100vh-64px)] w-full items-center gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_460px] lg:px-8">
        <section className="relative overflow-hidden rounded-[30px] border-2 border-[#f3ff37] bg-[#f4f0dc] p-5 text-[#071011] shadow-[0_30px_100px_rgba(0,0,0,.42)] sm:p-8">
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-[repeating-linear-gradient(135deg,rgba(7,16,17,.08)_0_12px,transparent_12px_24px)]" />
          <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#071011] bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] shadow-[5px_5px_0_#071011]">
            <ShieldCheck className="h-4 w-4 text-[#ff4d2e]" />
            NaikLevel AI
          </div>
          <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[0.92] tracking-[-0.06em] sm:mt-8 sm:text-6xl">
            Akses kelas,
            <span className="mt-2 block w-fit -rotate-1 bg-[#f3ff37] px-3 pb-2 pt-1 shadow-[8px_8px_0_#071011]">
              pembayaran
            </span>
            dan progress.
          </h1>
          <p className="mt-5 max-w-xl text-base font-black leading-7 text-[#243131] sm:mt-6 sm:text-lg sm:leading-8">
            Sistem login ini jadi pintu untuk checkout QRIS, upload bukti bayar, akses materi,
            progress belajar, dan sertifikat.
          </p>
          <div className="mt-5 grid gap-2 sm:mt-7 sm:grid-cols-3 sm:gap-3">
            {["Email verified", "Role student/admin", "Status server-side"].map((item) => (
              <div key={item} className="rounded-2xl border-2 border-[#071011]/15 bg-white/75 p-3 text-sm font-black sm:p-4">
                {item}
              </div>
            ))}
          </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-[30px] border border-white/15 bg-white/[0.07] p-5 shadow-[0_24px_80px_rgba(0,0,0,.35)] backdrop-blur-xl">
          <div className="mb-6">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#00f5d4]">Member access</p>
            <h2 className="mt-2 text-3xl font-black">{title}</h2>
            <p className="mt-2 text-sm font-semibold leading-6 text-white/65">{description}</p>
          </div>

          <form
            action={emailOnly ? "/api/auth/forgot-password" : showName ? "/api/auth/register" : "/api/auth/login"}
            method="post"
            className="grid gap-4"
          >
            {showName ? <Field icon={UserRound} label="Nama lengkap" name="name" autoComplete="name" /> : null}
            <Field icon={Mail} label="Email" name="email" type="email" autoComplete="email" />
            {!emailOnly ? (
              <Field
                icon={LockKeyhole}
                label="Password"
                name="password"
                type="password"
                autoComplete={showName ? "new-password" : "current-password"}
              />
            ) : null}

            {showName ? (
              <label className="grid gap-2 text-sm font-black text-white">
                Role awal
                <select
                  disabled
                  className="h-12 rounded-2xl border border-white/15 bg-[#071011] px-4 text-white/75 outline-none"
                >
                  <option>Student</option>
                </select>
              </label>
            ) : null}

            <button
              type="submit"
              className="mt-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 text-base font-black text-[#071011] transition hover:-translate-y-1 hover:bg-[#00f5d4]"
            >
              {actionLabel}
              <ArrowRight className="h-5 w-5" />
            </button>
            {!showName && !emailOnly ? (
              <a
                href="/api/auth/demo-login?role=admin&next=/admin"
                className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/20 px-5 text-sm font-black text-white transition hover:border-[#f3ff37] hover:text-[#f3ff37]"
              >
                Masuk sebagai admin demo
              </a>
            ) : null}
          </form>

          <div className="mt-6 rounded-2xl border border-white/12 bg-black/20 p-4 text-sm font-semibold leading-6 text-white/65">
            Session disimpan di cookie httpOnly bertanda tangan. Admin guard dicek server-side,
            bukan dari state browser.
          </div>
          <p className="mt-6 text-center text-sm font-semibold text-white/70">{footer}</p>
        </section>
      </div>
      <PublicFooter />
    </main>
  );
}

function Field({
  icon: Icon,
  label,
  name,
  type = "text",
  autoComplete,
}: {
  icon: typeof Mail;
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-black text-white">
      {label}
      <span className="flex h-12 items-center gap-3 rounded-2xl border border-white/15 bg-[#071011] px-4 text-white">
        <Icon className="h-5 w-5 text-[#f3ff37]" />
        <input
          name={name}
          type={type}
          required
          autoComplete={autoComplete}
          className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none placeholder:text-white/30"
          placeholder={label}
        />
      </span>
    </label>
  );
}
