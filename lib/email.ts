import "server-only";
import { Resend } from "resend";

export async function sendAccessApprovedEmail(input: { email: string; name?: string | null }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return;

  const resend = new Resend(apiKey);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://naiklevelai.hammad.studio";
  const greeting = input.name?.trim() ? `Halo ${input.name.trim()},` : "Halo,";
  const { error } = await resend.emails.send({
    from,
    to: input.email,
    subject: "Akses Build Your AI Stack sudah aktif",
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#07100e"><p>${greeting}</p><h1 style="font-size:30px;line-height:1.05">Ebook kamu sudah terbuka.</h1><p>Pembayaran sudah diverifikasi. Masuk memakai akun Google yang sama untuk membaca materi lengkap.</p><p><a href="${siteUrl}/learn/build-your-ai-stack" style="display:inline-block;padding:14px 18px;background:#efff27;border:2px solid #07100e;color:#07100e;font-weight:700;text-decoration:none">BUKA EBOOK →</a></p><p style="color:#66706c;font-size:12px">NaikLevelAI — Belajar AI. Langsung dipakai.</p></div>`,
  });
  if (error) console.error("Gagal mengirim email approval:", error.message);
}
