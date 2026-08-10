import Image from "next/image";
import type { ViewerAccess } from "@/lib/access-types";
import type { MaterialMeta } from "@/lib/materials";

const whatsappNumber = "6285199391215";

export default function AccessGate({ material, access }: { material: MaterialMeta; access: ViewerAccess }) {
  const price = access.priceLabel ?? "Rp49.000";
  const message = encodeURIComponent(
    `Halo NaikLevelAI, saya mau konfirmasi pembayaran untuk ebook "${material.shortTitle}" (${price}).`,
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section className="access-gate payment-gate static-payment-gate">
      <header>
        <span>PREMIUM EBOOK / MANUAL PAYMENT</span>
        <h2>Unlock ebook lengkap.</h2>
        <p>Bayar sekali lewat QRIS, simpan bukti pembayaran, lalu kirim langsung ke WhatsApp NaikLevelAI untuk verifikasi manual.</p>
      </header>

      <div className="payment-grid">
        <div className="qris-panel">
          <div className="qris-price"><span>ONE-TIME ACCESS</span><strong>{price}</strong></div>
          <div className="qris-frame"><Image src="/payment/qris-naiklevelai.jpeg" alt="QRIS pembayaran NaikLevelAI" fill sizes="(max-width: 760px) 90vw, 380px" /></div>
          <p>Scan dari aplikasi bank atau e-wallet yang mendukung QRIS.</p>
        </div>

        <div className="payment-steps">
          <div><span>01</span><p><b>SCAN & BAYAR</b>Bayar sebesar <strong>{price}</strong> melalui QRIS NaikLevelAI.</p></div>
          <div><span>02</span><p><b>SIMPAN BUKTI</b>Screenshot halaman pembayaran yang menampilkan status berhasil.</p></div>
          <div><span>03</span><p><b>KONFIRMASI MANUAL</b>Kirim bukti bayar lewat WhatsApp agar pesanan bisa diverifikasi.</p></div>
          <a className="whatsapp-confirm" href={whatsappUrl} target="_blank" rel="noreferrer">
            <span>KONFIRMASI VIA WHATSAPP</span>
            <b>0851-9939-1215</b>
            <i>↗</i>
          </a>
          <small>Setelah pembayaran dikonfirmasi, ebook akan dikirim manual melalui WhatsApp.</small>
        </div>
      </div>
    </section>
  );
}
