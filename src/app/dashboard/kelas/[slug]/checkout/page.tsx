import Image from "next/image";
import { Copy, ShieldCheck, Upload, WalletCards } from "lucide-react";
import { Badge, PageTitle, Panel, SectionHeader } from "@/components/ui";
import { formatRupiah, getCourse } from "@/lib/data";

export default async function CheckoutPage({
  params,
  searchParams,
}: PageProps<"/dashboard/kelas/[slug]/checkout">) {
  const { slug } = await params;
  const query = await searchParams;
  const course = getCourse(slug);
  const uniqueAmount = course.price + 3;
  const enrollmentId = typeof query.enrollment === "string" ? query.enrollment : "";

  return (
    <div className="space-y-6">
      <PageTitle
        title="Checkout QRIS"
        description="Scan QRIS, bayar nominal unik, lalu upload bukti. Admin approve untuk membuka akses materi."
      />
      <section className="overflow-hidden rounded-[30px] border-2 border-[#f3ff37] bg-[#f4f0dc] text-[#071011] shadow-[0_30px_100px_rgba(0,0,0,.42)]">
        <div className="grid lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative border-b-2 border-[#071011] bg-[#071011] p-5 text-white sm:p-8 lg:border-b-0 lg:border-r-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge tone="amber">NaikLevel AI</Badge>
              <Badge tone="red">pending_payment</Badge>
            </div>
            <h2 className="mt-7 max-w-2xl text-5xl font-black leading-[0.95] tracking-[-0.05em] sm:text-6xl">
              Pembayaran Kelas OpenClaw
            </h2>
            <p className="mt-4 max-w-2xl text-lg font-black leading-8 text-white/68">
              Scan QRIS di bawah untuk bayar {formatRupiah(uniqueAmount)}. Nominal +003 dipakai sebagai kode unik.
            </p>
            <div className="mt-7 grid place-items-center rounded-[30px] border-2 border-[#f3ff37]/70 bg-white p-3 shadow-[10px_10px_0_rgba(243,255,55,.28)] sm:p-5">
              <Image
                src="/images/qris-openclaw.jpeg"
                alt="QRIS pembayaran NaikLevel AI"
                width={900}
                height={1200}
                priority
                className="max-h-[620px] w-full rounded-[22px] object-contain"
              />
            </div>
          </div>

          <div className="p-5 sm:p-8">
            <div className="rounded-[28px] border-2 border-[#071011] bg-[#f3ff37] p-5 shadow-[8px_8px_0_#071011]">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-black uppercase tracking-[0.24em]">Nominal</p>
                <WalletCards className="h-7 w-7" />
              </div>
              <p className="mt-3 text-6xl font-black tracking-[-0.06em]">{formatRupiah(uniqueAmount)}</p>
              <p className="mt-2 text-sm font-bold">Harga kelas {formatRupiah(course.price)}, kode unik +003.</p>
            </div>

            <div className="mt-6 space-y-3">
              <Step icon={ShieldCheck} text="Transfer sesuai nominal unik." />
              <Step icon={Copy} text="Screenshot bukti pembayaran." />
              <Step icon={Upload} text="Upload bukti untuk verifikasi admin." />
            </div>

            <Panel className="mt-6 bg-white/75">
              <SectionHeader title={course.title} description="Enrollment expires otomatis dalam 24 jam." />
              <form
                action={enrollmentId ? `/api/enrollments/${enrollmentId}/proof` : undefined}
                method="post"
                encType="multipart/form-data"
                className="grid gap-5 p-5"
              >
                <label className="grid gap-2 text-sm font-black text-[#071011]">
                  Nama pengirim
                  <input className="h-12 rounded-2xl border-2 border-[#071011]/15 bg-white px-4 outline-none focus:border-[#00a59a]" />
                </label>
                <label className="grid gap-2 text-sm font-black text-[#071011]">
                  Bukti bayar
                  <div className="grid min-h-36 place-items-center rounded-[24px] border-2 border-dashed border-[#071011]/25 bg-[#f4f0dc] p-6 text-center">
                    <Upload aria-hidden className="mx-auto text-[#0d7d78]" size={28} />
                    <p className="mt-3 text-sm font-black">Upload jpg/png/webp maks 5MB</p>
                    <p className="mt-1 text-xs font-bold text-[#4d5a5c]">File privat, admin melihat via signed URL di produksi.</p>
                    <input
                      name="proof"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      required
                      className="mt-4 max-w-full text-xs font-bold"
                    />
                  </div>
                </label>
                <button
                  disabled={!enrollmentId}
                  className="min-h-14 rounded-2xl bg-[#071011] px-6 py-4 text-base font-black text-white shadow-[6px_6px_0_#ff4d2e] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {enrollmentId ? "Kirim bukti bayar" : "Buat enrollment dari halaman kelas dulu"}
                </button>
                <Badge tone="amber">Status setelah upload: pending_verification</Badge>
              </form>
            </Panel>
          </div>
        </div>
      </section>
    </div>
  );
}

function Step({ icon: Icon, text }: { icon: typeof ShieldCheck; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border-2 border-[#071011]/10 bg-white/75 p-4 font-black leading-6">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#071011] text-[#f3ff37]">
        <Icon aria-hidden size={18} />
      </span>
      <span className="pt-1">{text}</span>
    </div>
  );
}
