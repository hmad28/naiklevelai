import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, CheckCircle2, Clock3, FileText, MessageCircle, Rocket, Star, Users } from "lucide-react";
import { PublicPage } from "@/components/public-shell";
import { Badge, ButtonLink, Panel, SectionHeader } from "@/components/ui";
import { courses, formatRupiah, getCourse, modules } from "@/lib/data";

const techStack = ["OpenClaw", "Node.js", "Git", "API Key", "Markdown", "Workflow"];
const prerequisites = ["Laptop pribadi", "Internet stabil", "Akun email aktif", "Tidak wajib bisa coding"];
const facilities = ["Sertifikat digital", "Lifetime access", "Attachment latihan", "Status pembayaran transparan", "Preview materi gratis", "Support via admin"];
const reviews = [
  ["Raka", "Bahasanya langsung ke praktik. Setup awal yang biasanya bikin bingung jadi lebih jelas."],
  ["Dina", "Saya suka checklist dan struktur modulnya. Enak buat lanjut belajar sedikit-sedikit."],
];

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailPage({ params }: PageProps<"/kelas/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);

  if (!course) notFound();

  const seatsLeft = course.quota - course.quotaTaken;

  return (
    <PublicPage>
      <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-sm font-black text-[#f3ff37] transition hover:border-[#f3ff37]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke katalog
        </Link>

        <section className="mt-5 grid gap-6 xl:grid-cols-[1fr_420px]">
          <article className="relative overflow-hidden rounded-[30px] border-2 border-[#f3ff37] bg-[#f4f0dc] p-5 text-[#071011] shadow-[0_30px_100px_rgba(0,0,0,.42)] sm:p-8">
            <div className="absolute right-[-68px] top-10 hidden h-24 w-[360px] rotate-12 bg-[#ff4d2e] text-center text-sm font-black uppercase tracking-[0.24em] text-white shadow-xl sm:block">
              <span className="block translate-y-9">Sisa {seatsLeft} Seat</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="blue">{course.category}</Badge>
              <Badge tone="amber">Sisa {seatsLeft} seat</Badge>
            </div>
            <h1 className="mt-6 max-w-4xl text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl">
              {course.title.includes("OpenClaw") ? (
                <>
                  Kelas
                  <span className="mt-2 block w-fit -rotate-1 bg-[#f3ff37] px-3 pb-2 pt-1 text-[#071011] shadow-[8px_8px_0_#071011]">
                    OpenClaw
                  </span>
                  <span className="block">dari Nol</span>
                </>
              ) : (
                course.title
              )}
            </h1>
            <p className="mt-6 max-w-3xl text-lg font-black leading-8 text-[#243131]">{course.description}</p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <Info icon={Clock3} label="Durasi" value={course.duration} />
              <Info icon={FileText} label="Materi" value={`${course.lessons} lesson`} />
              <Info icon={Users} label="Kuota" value={`${seatsLeft}/${course.quota} tersisa`} />
            </div>

            <div className="mt-7 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
              <Panel className="overflow-hidden bg-[#071011] text-white">
                <div className="grid min-h-64 place-items-center bg-[linear-gradient(135deg,#071011,#10292c)] p-6 text-center">
                  <div>
                    <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#f3ff37] text-[#071011] shadow-[6px_6px_0_#00f5d4]">
                      <Rocket className="h-8 w-8" />
                    </div>
                    <p className="mt-5 text-xs font-black uppercase tracking-[0.24em] text-[#00f5d4]">Preview video</p>
                    <h2 className="mt-2 text-3xl font-black tracking-[-0.04em]">Trailer kelas & demo workflow</h2>
                  </div>
                </div>
              </Panel>
              <Panel className="bg-white/80 p-5">
                <h2 className="text-xl font-black text-[#071011]">Mentor</h2>
                <div className="mt-4 flex gap-4">
                  <div className="grid size-16 shrink-0 place-items-center rounded-3xl bg-[#071011] text-lg font-black text-[#f3ff37]">
                    M
                  </div>
                  <div>
                    <h3 className="font-black text-[#071011]">{course.instructor}</h3>
                    <p className="mt-2 text-sm font-bold leading-6 text-[#4d5a5c]">
                      Builder dan operator AI workflow di NaikLevel AI. Fokus mengajar setup praktis,
                      automation kecil, dan workflow yang bisa dipakai langsung.
                    </p>
                  </div>
                </div>
              </Panel>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {[
                ["Akses member", "Materi terbuka setelah pembayaran approved."],
                ["Belajar bertahap", "Modul, video, PDF, teks, dan link eksternal."],
                ["Sertifikat", "Terbit saat progress kelas mencapai 100%."],
              ].map(([title, text]) => (
                <Panel key={title} className="bg-white/80 p-5">
                  <Award className="h-5 w-5 text-[#0d7d78]" />
                  <h2 className="mt-3 text-lg font-black text-[#071011]">{title}</h2>
                  <p className="mt-2 text-sm font-bold leading-6 text-[#4d5a5c]">{text}</p>
                </Panel>
              ))}
            </div>

            <Panel className="mt-7 bg-white/80 p-5">
              <h2 className="text-xl font-black text-[#071011]">Outcome</h2>
              <p className="mt-2 text-sm font-bold leading-6 text-[#4d5a5c]">{course.outcome}</p>
            </Panel>

            <div className="mt-7 grid gap-4 lg:grid-cols-3">
              <InfoPanel title="Tools & tech stack" items={techStack} />
              <InfoPanel title="Prerequisites" items={prerequisites} />
              <InfoPanel title="Fasilitas kelas" items={facilities} />
            </div>

            <Panel className="mt-7 bg-white/80">
              <SectionHeader
                title="Kurikulum"
                description="Preview struktur modul. Konten lengkap terbuka setelah pembayaran approved."
              />
              <div className="divide-y-2 divide-[#071011]/10">
                {modules.map((module) => (
                  <div key={module.id} className="p-5">
                    <h3 className="font-black text-[#071011]">{module.title}</h3>
                    <div className="mt-3 grid gap-2">
                      {module.materials.map((material) => (
                        <div
                          key={material.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#071011]/10 bg-[#f4f0dc] px-4 py-3 text-sm font-black"
                        >
                          <span>{material.title}</span>
                          {material.preview ? <Badge tone="emerald">Preview</Badge> : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            <div className="mt-7 grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
              <Panel className="bg-white/80 p-5">
                <h2 className="text-xl font-black text-[#071011]">Review peserta</h2>
                <div className="mt-4 grid gap-3">
                  {reviews.map(([name, text]) => (
                    <div key={name} className="rounded-2xl border-2 border-[#071011]/10 bg-[#f4f0dc] p-4">
                      <div className="flex gap-1 text-[#071011]">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star key={index} className="h-4 w-4 fill-[#f3ff37]" />
                        ))}
                      </div>
                      <p className="mt-3 text-sm font-bold leading-6 text-[#4d5a5c]">{text}</p>
                      <p className="mt-3 font-black text-[#071011]">{name}</p>
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel className="bg-[#071011] p-5 text-white">
                <h2 className="text-xl font-black">Related courses</h2>
                <div className="mt-4 grid gap-3">
                  {courses.filter((item) => item.slug !== course.slug).map((item) => (
                    <Link
                      key={item.slug}
                      href={`/kelas/${item.slug}`}
                      className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 transition hover:border-[#f3ff37]"
                    >
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#00f5d4]">{item.category}</p>
                      <h3 className="mt-2 font-black">{item.title}</h3>
                      <p className="mt-1 text-sm font-bold text-[#f3ff37]">{formatRupiah(item.price)}</p>
                    </Link>
                  ))}
                </div>
              </Panel>
            </div>
          </article>

          <aside className="relative overflow-hidden rounded-[30px] border border-white/15 bg-white/[0.07] p-5 shadow-[0_24px_80px_rgba(0,0,0,.35)] backdrop-blur-xl sm:p-6 xl:self-start">
            <div className="absolute inset-x-0 top-0 h-2 bg-[linear-gradient(90deg,#f3ff37,#00f5d4,#ff4d2e)]" />
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[#00f5d4]">Checkout</p>
                <h2 className="mt-2 text-3xl font-black">{course.title}</h2>
              </div>
              <Rocket className="h-9 w-9 text-[#f3ff37]" />
            </div>
            <div className="mt-6 rounded-3xl bg-[#f3ff37] p-5 text-[#071011]">
              <p className="text-sm font-black uppercase tracking-[0.18em]">Harga kelas</p>
              <p className="mt-3 text-5xl font-black tracking-[-0.05em]">{formatRupiah(course.price)}</p>
              <p className="mt-2 text-sm font-bold">Manual QRIS dengan kode unik untuk pencocokan admin.</p>
            </div>
            <div className="mt-5 space-y-3">
              {["Register / login member", "Upload bukti bayar privat", "Akses terbuka setelah approve"].map(
                (item) => (
                  <div key={item} className="flex gap-3 rounded-2xl border border-white/12 bg-black/20 p-4 font-black">
                    <CheckCircle2 className="h-5 w-5 text-[#f3ff37]" />
                    {item}
                  </div>
                ),
              )}
            </div>
            <div className="mt-6">
              {seatsLeft > 0 ? (
                <form action="/api/enrollments" method="post">
                  <input type="hidden" name="courseSlug" value={course.slug} />
                  <button className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#f3ff37] px-6 py-4 text-center text-base font-black text-[#071011] shadow-[6px_6px_0_#ff4d2e] transition hover:-translate-y-1">
                    Daftar Kelas
                  </button>
                </form>
              ) : (
                <ButtonLink href="/" variant="secondary">
                  Waitlist
                </ButtonLink>
              )}
            </div>
            <a
              href="https://www.instagram.com/naiklevel.aiofficial/"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/20 px-4 font-black text-white transition hover:border-[#f3ff37] hover:text-[#f3ff37]"
            >
              <MessageCircle className="h-5 w-5" />
              Tanya admin
            </a>
          </aside>
        </section>
      </div>
    </PublicPage>
  );
}

function InfoPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <Panel className="bg-white/80 p-5">
      <h2 className="text-lg font-black text-[#071011]">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-full border-2 border-[#071011]/10 bg-white px-3 py-2 text-xs font-black text-[#071011]">
            {item}
          </span>
        ))}
      </div>
    </Panel>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof Clock3; label: string; value: string }) {
  return (
    <div className="rounded-2xl border-2 border-[#071011]/15 bg-[#071011] p-4 text-white">
      <Icon className="h-5 w-5 text-[#f3ff37]" />
      <p className="mt-3 text-[11px] font-black uppercase tracking-[0.22em] text-white/45">{label}</p>
      <p className="mt-1 text-lg font-black">{value}</p>
    </div>
  );
}
