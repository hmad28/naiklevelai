import Link from "next/link";
import { ArrowRight, CircleDollarSign, GraduationCap, ShieldCheck } from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { Badge, PageTitle, Panel, SectionHeader, StatusBadge } from "@/components/ui";
import { courses, enrollments, formatRupiah } from "@/lib/data";

export default function DashboardPage() {
  const activeCourses = courses.filter((course) => (course.progress ?? 0) > 0);
  const pending = enrollments[0];

  return (
    <div className="space-y-6">
      <PageTitle
        title="Dashboard belajar"
        description="Pantau akses kelas, status pembayaran QRIS, progress materi, dan sertifikat dari satu tempat."
      />

      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {[
          {
            label: "Kelas",
            value: `${activeCourses.length}`,
            helper: "aktif",
            icon: GraduationCap,
          },
          {
            label: "Bayar",
            value: "39.003",
            helper: "unik",
            icon: CircleDollarSign,
          },
          {
            label: "Akses",
            value: "Pending",
            helper: "admin",
            icon: ShieldCheck,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border-2 border-[#071011]/15 bg-white p-3 text-[#071011] shadow-[4px_4px_0_rgba(7,16,17,.14)] sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#0d7d78] sm:text-xs">
                  {item.label}
                </p>
                <span className="grid size-8 place-items-center rounded-xl bg-[#f3ff37] sm:size-10">
                  <Icon aria-hidden size={16} />
                </span>
              </div>
              <p className="mt-3 text-xl font-black leading-none tracking-[-0.04em] sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-bold text-[#4d5a5c]">{item.helper}</p>
            </div>
          );
        })}
      </div>

      <Panel>
        <SectionHeader title="Status pembayaran" description="Status ini server-side di produksi." />
        <div className="grid gap-4 p-5 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-slate-950">{pending.courseTitle}</h2>
                <p className="mt-1 text-sm text-slate-500">{pending.email}</p>
              </div>
              <StatusBadge status={pending.status} />
            </div>
            <div className="mt-4 grid gap-3 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-3">
              <div>
                <p className="text-slate-500">Nominal</p>
                <p className="font-semibold text-slate-950">{formatRupiah(pending.amountExpected)}</p>
              </div>
              <div>
                <p className="text-slate-500">Upload</p>
                <p className="font-semibold text-slate-950">{pending.uploadedAt}</p>
              </div>
              <div>
                <p className="text-slate-500">Expires</p>
                <p className="font-semibold text-slate-950">{pending.expiresAt}</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-dashed border-slate-300 bg-white p-4">
            <Badge tone="amber">Menunggu verifikasi admin</Badge>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Jika ditolak, peserta bisa upload ulang bukti tanpa membuat enrollment baru.
            </p>
          </div>
        </div>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Checkout ulang", "/dashboard/kelas/openclaw-dari-nol/checkout"],
          ["Lanjut materi", "/dashboard/kelas/openclaw-dari-nol"],
          ["Lihat sertifikat", "/dashboard/sertifikat"],
        ].map(([label, href]) => (
          <Link
            key={label}
            href={href}
            className="inline-flex min-h-12 items-center justify-between rounded-2xl border border-white/15 bg-white/[0.07] px-4 font-black text-white transition hover:bg-[#f3ff37] hover:text-[#071011]"
          >
            {label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ))}
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-black text-white">Kelas saya</h2>
          <Badge tone="blue">3 enrollment</Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} dashboard />
          ))}
        </div>
      </div>
    </div>
  );
}
