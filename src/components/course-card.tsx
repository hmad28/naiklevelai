import { BookOpen, Star, Users } from "lucide-react";
import type { Course } from "@/lib/data";
import { formatRupiah } from "@/lib/data";
import { Badge, ButtonLink, Panel, ProgressBar } from "@/components/ui";

export function CourseCard({ course, dashboard = false }: { course: Course; dashboard?: boolean }) {
  const seatsLeft = course.quota - course.quotaTaken;

  return (
    <Panel className="group flex h-full flex-col overflow-hidden bg-[#f4f0dc] p-0 text-[#071011] transition duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_rgba(243,255,55,.45)]">
      <div className="relative h-40 overflow-hidden bg-[#071011] p-5 text-white">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(135deg,rgba(243,255,55,.4)_1px,transparent_1px)] [background-size:18px_18px]" />
        <div className="absolute bottom-0 right-0 h-20 w-36 skew-x-[-16deg] bg-[#ff4d2e]" />
        <div className="flex items-start justify-between gap-3">
          <Badge tone={seatsLeft > 0 ? "emerald" : "red"}>
            {seatsLeft > 0 ? `Sisa ${seatsLeft} seat` : "Kuota penuh"}
          </Badge>
          <span className="rounded-full bg-[#f3ff37] px-3 py-1 text-sm font-black text-[#071011]">
            {formatRupiah(course.price)}
          </span>
        </div>
        <p className="mt-8 text-xs font-black uppercase tracking-[0.18em] text-[#00f5d4]">
          {course.category}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl font-black leading-tight tracking-[-0.03em] text-[#071011]">
          {course.title}
        </h3>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-black uppercase tracking-[0.14em]">
          <span className="rounded-full bg-[#071011] px-3 py-1 text-[#f3ff37]">{course.level}</span>
          <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#071011]/10 bg-white px-3 py-1 text-[#071011]">
            <Star className="h-3.5 w-3.5 fill-[#f3ff37] text-[#071011]" />
            {course.rating}
          </span>
        </div>
        <p className="mt-3 text-xs font-black uppercase tracking-[0.14em] text-[#0d7d78]">
          Mentor: {course.instructor}
        </p>
        <p className="mt-3 min-h-20 text-sm font-semibold leading-6 text-[#243131]">{course.description}</p>
        <div className="mt-5 grid grid-cols-2 gap-2 text-sm text-slate-600">
          <span className="flex items-center gap-2 rounded-2xl border-2 border-[#071011]/10 bg-white/75 p-3 font-black text-[#071011]">
            <BookOpen aria-hidden size={16} />
            {course.lessons} materi
          </span>
          <span className="flex items-center gap-2 rounded-2xl border-2 border-[#071011]/10 bg-white/75 p-3 font-black text-[#071011]">
            <Users aria-hidden size={16} />
            {course.quotaTaken}/{course.quota}
          </span>
        </div>
        {dashboard ? (
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Progress</span>
              <span>{course.progress ?? 0}%</span>
            </div>
            <ProgressBar value={course.progress ?? 0} />
          </div>
        ) : null}
        <div className="mt-auto pt-5">
          <ButtonLink href={dashboard ? `/dashboard/kelas/${course.slug}` : `/kelas/${course.slug}`}>
            {dashboard ? "Lanjut belajar" : "Lihat kelas"}
          </ButtonLink>
        </div>
      </div>
    </Panel>
  );
}
