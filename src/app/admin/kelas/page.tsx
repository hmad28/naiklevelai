import { CourseCard } from "@/components/course-card";
import { Badge, PageTitle, Panel, SectionHeader } from "@/components/ui";
import { courses } from "@/lib/data";

export default function AdminCoursesPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Manajemen kelas"
        description="CRUD kelas, status publish, kuota, harga, dan preview konten."
      >
        <button className="h-10 rounded-md bg-slate-950 px-4 text-sm font-semibold text-white">
          Tambah kelas
        </button>
      </PageTitle>
      <div className="grid gap-4 md:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
      <Panel>
        <SectionHeader title="Draft schema" description="Field utama sesuai PRD data model." />
        <div className="flex flex-wrap gap-2 p-5">
          {["title", "slug", "price", "quota", "status", "instructor_id", "thumbnail_url"].map((field) => (
            <Badge key={field} tone="slate">
              {field}
            </Badge>
          ))}
        </div>
      </Panel>
    </div>
  );
}
