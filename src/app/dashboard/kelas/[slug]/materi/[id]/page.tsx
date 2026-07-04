import { CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import { Badge, PageTitle, Panel } from "@/components/ui";
import { getCourse, getMaterial } from "@/lib/data";

export default async function MaterialPage({
  params,
}: PageProps<"/dashboard/kelas/[slug]/materi/[id]">) {
  const { slug, id } = await params;
  const course = getCourse(slug);
  const material = getMaterial(id);

  if (!material) notFound();

  return (
    <div className="space-y-6">
      <PageTitle title={material.title} description={`${course.title} - ${material.duration}`} />
      <Panel className="overflow-hidden">
        <div className="grid aspect-video place-items-center bg-slate-950 text-center text-white">
          <div>
            <p className="text-sm font-semibold">Konten {material.type}</p>
            <p className="mt-2 text-sm text-slate-300">
              Area ini siap dihubungkan ke video embed, PDF viewer, markdown, atau link eksternal.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <Badge tone={material.completed ? "emerald" : "slate"}>
            {material.completed ? "Sudah selesai" : "Belum selesai"}
          </Badge>
          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white">
            <CheckCircle2 aria-hidden size={16} />
            Tandai selesai
          </button>
        </div>
      </Panel>
    </div>
  );
}
