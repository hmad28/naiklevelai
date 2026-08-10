import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { signInWithGoogle } from "@/app/auth/actions";

export const metadata: Metadata = {
  title: "Masuk | NaikLevelAI",
  description: "Masuk dengan Google untuk membuka ebook premium NaikLevelAI.",
};

type LoginPageProps = { searchParams: Promise<{ next?: string; error?: string }> };

function safeNext(value?: string) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/learn/build-your-ai-stack";
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const session = await auth();
  if (session?.user) redirect(next);

  return (
    <main className="login-page dark-grid">
      <div className="login-aurora login-aurora-one" />
      <div className="login-aurora login-aurora-two" />
      <header className="login-header">
        <Link href="/" className="brand"><span>NAIKLEVEL</span><b>AI</b><i>↑</i></Link>
        <Link href={next} className="login-back">← KEMBALI KE PREVIEW</Link>
      </header>

      <section className="login-stage">
        <div className="login-manifesto">
          <p className="kicker"><span>↑</span> PREMIUM READER ACCESS</p>
          <h1>Satu akun.<br /><em>Akses milikmu.</em></h1>
          <p>Login hanya diperlukan untuk materi berbayar. Semua guide gratis tetap bisa dibaca tanpa akun.</p>
          <div className="login-flow" aria-label="Alur akses"><span><b>01</b> SIGN IN</span><i>→</i><span><b>02</b> VERIFY</span><i>→</i><span><b>03</b> READ</span></div>
        </div>

        <div className="login-panel-wrap">
          <div className="login-panel">
            <div className="login-panel-top"><span>SECURE ACCESS / 01</span><i>● GOOGLE OAUTH</i></div>
            <div className="login-panel-mark">↑</div>
            <span className="login-panel-kicker">BUILD YOUR AI STACK</span>
            <h2>Masuk untuk<br />cek akses.</h2>
            <p>Gunakan email Google yang sama dengan email yang kamu kirim saat konfirmasi pembayaran.</p>
            {params.error && <div className="login-error">Login Google belum berhasil. Silakan coba lagi.</div>}
            <form action={signInWithGoogle}>
              <input type="hidden" name="returnTo" value={next} />
              <button className="login-google-button"><i>G</i><span>LANJUTKAN DENGAN GOOGLE</span><b>→</b></button>
            </form>
            <small>Guide gratis tidak membutuhkan login · Akses premium terikat ke email Google</small>
          </div>
          <div className="login-panel-shadow login-shadow-one" />
          <div className="login-panel-shadow login-shadow-two" />
        </div>
      </section>
      <footer className="login-footer"><span>NAIKLEVEL SYSTEM / 2026</span><span>SECURE READER ACCESS ↑</span></footer>
    </main>
  );
}
