"use client";

import Image from "next/image";
import { signInWithGoogle } from "@/app/auth/actions";
import type { ViewerAccess } from "@/lib/access-types";
import type { MaterialMeta } from "@/lib/materials";
import { requestPaidAccess } from "./actions";

const whatsappNumber = "6285199391215";

export default function AccessGate({ material, access }: { material: MaterialMeta; access: ViewerAccess }) {
  if (access.mode === "preview") return <LoginGate material={material} />;
  if (access.mode === "pending") return <PendingGate material={material} email={access.viewer?.email ?? "akun kamu"} />;
  return <PaymentGate material={material} access={access} />;
}

function LoginGate({ material }: { material: MaterialMeta }) {
  return (
    <section className="access-gate login-gate">
      <div className="gate-index">ACCESS<br />POINT 01</div>
      <div className="gate-copy">
        <span>PREVIEW SELESAI</span>
        <h2>Masuk untuk cek akses.</h2>
        <p>Gunakan akun Google yang akan dihubungkan ke pembelian ebook ini.</p>
        <form action={signInWithGoogle}>
          <input type="hidden" name="returnTo" value={`/learn/${material.slug}`} />
          <button className="google-login"><i>G</i><span>LANJUTKAN DENGAN GOOGLE</span><b>→</b></button>
        </form>
        <small>Guide gratis tetap tanpa login · Akses premium terikat ke email</small>
      </div>
      <div className="gate-pattern" aria-hidden="true"><b>LOGIN</b><b>VERIFY</b><b>READ</b></div>
    </section>
  );
}

function PendingGate({ material, email }: { material: MaterialMeta; email: string }) {
  const message = encodeURIComponent(
    `Halo NaikLevelAI, saya mau melanjutkan konfirmasi ebook "${material.shortTitle}". Email Google saya: ${email}.`,
  );
  return (
    <section className="access-gate pending-gate">
      <div className="pending-signal"><i /><span>REQUEST SAVED</span></div>
      <div>
        <span>STATUS / MENUNGGU VERIFIKASI</span>
        <h2>Permintaan akses sudah masuk.</h2>
        <p>Kirim bukti pembayaran melalui WhatsApp dari akun <strong>{email}</strong>. Setelah disetujui, refresh halaman ini.</p>
      </div>
      <a href={`https://wa.me/${whatsappNumber}?text=${message}`} target="_blank" rel="noreferrer">BUKA WHATSAPP ↗</a>
    </section>
  );
}

function PaymentGate({ material, access }: { material: MaterialMeta; access: ViewerAccess }) {
  const price = access.priceLabel ?? "Rp49.000";
  return (
    <section className="access-gate payment-gate static-payment-gate">
      <header>
        <span>{access.mode === "rejected" ? "PAYMENT NEEDS REVIEW" : "PREMIUM EBOOK / MANUAL PAYMENT"}</span>
        <h2>{access.mode === "rejected" ? "Kirim ulang bukti bayar." : "Unlock ebook lengkap."}</h2>
        <p>Bayar sekali lewat QRIS, lalu konfirmasi melalui WhatsApp. Akses akan terikat ke <strong>{access.viewer?.email}</strong>.</p>
      </header>

      <div className="payment-grid">
        <div className="qris-panel">
          <div className="qris-price"><span>ONE-TIME ACCESS</span><strong>{price}</strong></div>
          <div className="qris-frame"><Image src="/payment/qris-naiklevelai.jpeg" alt="QRIS pembayaran NaikLevelAI" fill sizes="(max-width: 760px) 90vw, 380px" /></div>
          <p>Scan dari aplikasi bank atau e-wallet yang mendukung QRIS.</p>
        </div>

        <div className="payment-steps">
          <div><span>01</span><p><b>SCAN & BAYAR</b>Bayar sebesar <strong>{price}</strong> melalui QRIS NaikLevelAI.</p></div>
          <div><span>02</span><p><b>SIMPAN BUKTI</b>Screenshot transaksi yang menampilkan status berhasil.</p></div>
          <div><span>03</span><p><b>KONFIRMASI</b>Tombol berikut menyimpan permintaan lalu membuka WhatsApp dengan email kamu.</p></div>
          <form action={requestPaidAccess}>
            <input type="hidden" name="materialSlug" value={material.slug} />
            <button className="whatsapp-confirm">
              <span>SAYA SUDAH BAYAR</span>
              <b>Konfirmasi WhatsApp</b>
              <i>↗</i>
            </button>
          </form>
          <small>Verifikasi dilakukan manual. Setelah approved, hanya akun Google ini yang dapat membuka ebook penuh.</small>
        </div>
      </div>
    </section>
  );
}
