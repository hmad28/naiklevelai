"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { signInWithGoogle } from "@/app/auth/actions";
import type { ViewerAccess } from "@/lib/access-types";
import type { MaterialMeta } from "@/lib/materials";

export default function AccessGate({ material, access }: { material: MaterialMeta; access: ViewerAccess }) {
  if (access.mode === "preview") return <LoginGate material={material} configured={access.authConfigured} />;
  if (access.mode === "pending") return <PendingGate email={access.viewer?.email ?? "akun kamu"} />;
  return <PaymentGate material={material} access={access} />;
}

function LoginGate({ material, configured }: { material: MaterialMeta; configured: boolean }) {
  return (
    <section className="access-gate login-gate">
      <div className="gate-index">ACCESS<br />POINT 01</div>
      <div className="gate-copy">
        <span>PREVIEW SELESAI</span>
        <h2>Masuk untuk lanjut membaca.</h2>
        <p>Login menyimpan progress, bookmark, dan akses materi kamu di satu akun.</p>
        <form action={signInWithGoogle}>
          <input type="hidden" name="returnTo" value={`/learn/${material.slug}`} />
          <button className="google-login" disabled={!configured}><i>G</i>{configured ? "LANJUTKAN DENGAN GOOGLE" : "LOGIN SEDANG DISIAPKAN"}<b>→</b></button>
        </form>
        <small>Gratis · Tanpa password baru · Lanjut dari posisi terakhir</small>
      </div>
      <div className="gate-pattern" aria-hidden="true"><b>READ</b><b>KEEP</b><b>BUILD</b></div>
    </section>
  );
}

function PendingGate({ email }: { email: string }) {
  return (
    <section className="access-gate pending-gate">
      <div className="pending-signal"><i /><span>PAYMENT RECEIVED</span></div>
      <div>
        <span>STATUS / MENUNGGU VERIFIKASI</span>
        <h2>Bukti bayar sudah masuk.</h2>
        <p>Admin akan memeriksa pembayaran dari <strong>{email}</strong>. Setelah disetujui, materi penuh otomatis terbuka di akun ini.</p>
      </div>
      <button onClick={() => window.location.reload()}>CEK STATUS LAGI ↻</button>
    </section>
  );
}

function PaymentGate({ material, access }: { material: MaterialMeta; access: ViewerAccess }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const proof = fileRef.current?.files?.[0];
    if (!proof) { setError("Pilih screenshot atau PDF bukti pembayaran dulu."); return; }
    setState("sending");
    setError("");
    const formData = new FormData();
    formData.set("materialSlug", material.slug);
    formData.set("proof", proof);
    const response = await fetch("/api/access/request", { method: "POST", body: formData });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) { setError(result.error ?? "Pengiriman gagal. Coba lagi."); setState("idle"); return; }
    setState("sent");
    router.refresh();
  };

  if (state === "sent") return <PendingGate email={access.viewer?.email ?? "akun kamu"} />;

  return (
    <section className="access-gate payment-gate">
      <header>
        <span>PREMIUM GUIDE / MANUAL ACCESS</span>
        <h2>Unlock materi lengkap.</h2>
        <p>Bayar sekali, upload bukti, lalu tunggu Hammad memverifikasi akses akun kamu.</p>
      </header>

      {access.mode === "rejected" && <div className="payment-rejected"><b>BUKTI SEBELUMNYA BELUM DITERIMA</b><span>Cek nominal atau kirim ulang bukti yang lebih jelas.</span></div>}

      <div className="payment-grid">
        <div className="qris-panel">
          <div className="qris-price"><span>ONE-TIME ACCESS</span><strong>{access.priceLabel ?? "Rp49.000"}</strong></div>
          <div className="qris-frame"><Image src="/payment/qris-naiklevelai.jpeg" alt="QRIS pembayaran NaikLevelAI" fill sizes="(max-width: 760px) 90vw, 380px" /></div>
          <p>Scan dari aplikasi bank atau e-wallet yang mendukung QRIS.</p>
        </div>

        <form className="payment-steps" onSubmit={submit}>
          <div><span>01</span><p><b>SCAN & BAYAR</b>Masukkan nominal <strong>{access.priceLabel ?? "Rp49.000"}</strong> dan selesaikan pembayaran.</p></div>
          <div><span>02</span><p><b>SIMPAN BUKTI</b>Screenshot halaman pembayaran yang menampilkan status berhasil.</p></div>
          <div><span>03</span><p><b>UPLOAD</b>Gunakan JPG, PNG, WEBP, atau PDF. Maksimal 5 MB.</p></div>
          <label className={`proof-picker ${fileName ? "has-file" : ""}`}>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} />
            <span>{fileName ? "BUKTI SIAP" : "PILIH BUKTI BAYAR"}</span>
            <b>{fileName || "JPG / PNG / WEBP / PDF"}</b>
            <i>{fileName ? "✓" : "+"}</i>
          </label>
          {error && <p className="payment-error">{error}</p>}
          <button className="submit-proof" disabled={state === "sending"}>{state === "sending" ? "MENGIRIM..." : "KIRIM UNTUK VERIFIKASI →"}</button>
          <small>Verifikasi dilakukan manual. Akses akan menempel ke akun Google <b>{access.viewer?.email}</b>.</small>
        </form>
      </div>
    </section>
  );
}
