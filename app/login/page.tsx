import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signInWithGoogle } from "@/app/auth/actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Masuk | NaikLevelAI",
  description: "Masuk ke NaikLevelAI untuk membuka library dan melanjutkan materi.",
};

export const dynamic = "force-dynamic";

type LoginPageProps = { searchParams: Promise<{ next?: string; error?: string }> };

function safeNext(value?: string) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/learn";
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const configured = isSupabaseConfigured();
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (user) redirect(next);

  return (
    <main className="login-page dark-grid">
      <div className="login-aurora login-aurora-one" />
      <div className="login-aurora login-aurora-two" />
      <header className="login-header">
        <Link href="/" className="brand"><span>NAIKLEVEL</span><b>AI</b><i>↑</i></Link>
        <Link href="/" className="login-back">← KEMBALI KE HOME</Link>
      </header>

      <section className="login-stage">
        <div className="login-manifesto">
          <p className="kicker"><span>↑</span> YOUR LEARNING ACCESS</p>
          <h1>Satu akun.<br /><em>Semua progres.</em></h1>
          <p>Buka seluruh library, simpan guide, dan lanjutkan belajar tanpa kehilangan posisi terakhir.</p>
          <div className="login-flow" aria-label="Alur akses"><span><b>01</b> SIGN IN</span><i>→</i><span><b>02</b> LEARN</span><i>→</i><span><b>03</b> BUILD</span></div>
        </div>

        <div className="login-panel-wrap">
          <div className="login-panel">
            <div className="login-panel-top"><span>ACCESS TERMINAL / 01</span><i>● LIVE</i></div>
            <div className="login-panel-mark">↑</div>
            <span className="login-panel-kicker">WELCOME TO NAIKLEVELAI</span>
            <h2>Masuk untuk<br />mulai belajar.</h2>
            <p>Gunakan akun Google. Lu nggak perlu membuat atau mengingat password baru.</p>
            {params.error && <div className="login-error">{params.error === "setup" ? "Login belum terhubung ke Supabase. Selesaikan konfigurasi environment terlebih dahulu." : "Login Google belum berhasil. Silakan coba lagi."}</div>}
            <form action={signInWithGoogle}>
              <input type="hidden" name="returnTo" value={next} />
              <button className="login-google-button" disabled={!configured}><i>G</i><span>{configured ? "LANJUTKAN DENGAN GOOGLE" : "LOGIN SEDANG DISIAPKAN"}</span><b>→</b></button>
            </form>
            <small>Dengan masuk, progres dan akses materi akan terhubung ke akun Google kamu.</small>
          </div>
          <div className="login-panel-shadow login-shadow-one" />
          <div className="login-panel-shadow login-shadow-two" />
        </div>
      </section>
      <footer className="login-footer"><span>NAIKLEVEL SYSTEM / 2026</span><span>LEARN → BUILD → LEVEL UP ↑</span></footer>
    </main>
  );
}
