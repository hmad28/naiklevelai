import { Badge, PageTitle, Panel } from "@/components/ui";
import { courses } from "@/lib/data";

export default function CertificatesPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Sertifikat"
        description="Sertifikat otomatis terbit setelah progress kelas mencapai 100%."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <Panel key={course.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold text-slate-950">{course.title}</h2>
                <p className="mt-2 text-sm text-slate-600">Kode verifikasi publik siap di `/verify/[code]`.</p>
              </div>
              <Badge tone={(course.progress ?? 0) === 100 ? "emerald" : "slate"}>
                {(course.progress ?? 0) === 100 ? "Terbit" : "Belum"}
              </Badge>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
