import Link from "next/link";
import { CheckCircle2, CirclePlay, FileText, Link2 } from "lucide-react";
import { Badge, PageTitle, Panel, ProgressBar, SectionHeader } from "@/components/ui";
import { getCourse, modules } from "@/lib/data";

export default async function StudentCoursePage({ params }: PageProps<"/dashboard/kelas/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);

  return (
    <div className="space-y-6">
      <PageTitle
        title={course.title}
        description="Akses materi aktif setelah pembayaran disetujui. Checklist materi bisa dipakai untuk tracking manual."
      />
      <Panel className="p-5">
        <div className="mb-2 flex items-center justify-between text-sm font-medium">
          <span>Progress kelas</span>
          <span>{course.progress}%</span>
        </div>
        <ProgressBar value={course.progress ?? 0} />
      </Panel>
      <Panel>
        <SectionHeader title="Daftar materi" description="Materi video, PDF, teks, dan link eksternal." />
        <div className="divide-y divide-slate-200">
          {modules.map((module) => (
            <div key={module.id} className="p-5">
              <h2 className="font-semibold text-slate-950">{module.title}</h2>
              <div className="mt-3 grid gap-2">
                {module.materials.map((material) => {
                  const Icon =
                    material.type === "video"
                      ? CirclePlay
                      : material.type === "link"
                        ? Link2
                        : FileText;
                  return (
                    <Link
                      key={material.id}
                      href={`/dashboard/kelas/${course.slug}/materi/${material.id}`}
                      className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-white p-3 transition hover:border-emerald-300"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="grid size-9 place-items-center rounded-md bg-slate-50 text-slate-600">
                          <Icon aria-hidden size={17} />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-slate-950">
                            {material.title}
                          </span>
                          <span className="text-xs text-slate-500">{material.duration}</span>
                        </span>
                      </span>
                      {material.completed ? (
                        <Badge tone="emerald">
                          <CheckCircle2 aria-hidden className="mr-1" size={13} />
                          Selesai
                        </Badge>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
