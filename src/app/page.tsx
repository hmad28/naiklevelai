import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Award,
  BadgePercent,
  BookOpen,
  Bot,
  CheckCircle2,
  Clock3,
  Gift,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Users,
} from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { PublicPage } from "@/components/public-shell";
import { courses } from "@/lib/data";

const outcomes = [
  "Install dan setup OpenClaw dari nol",
  "Bikin agent pertama sampai bisa dijalankan",
  "Connect basic ke workflow harian",
  "Template config + cara troubleshoot error awal",
];

const platformFlow = [
  { step: "01", title: "Akun", text: "User register, login, dan email verified sebelum checkout." },
  { step: "02", title: "QRIS", text: "Enrollment dibuat dengan nominal unik dan batas waktu 24 jam." },
  { step: "03", title: "Approve", text: "Admin cek bukti bayar, approve/reject, dan audit log tersimpan." },
  { step: "04", title: "Belajar", text: "Materi terbuka, progress tercatat, sertifikat bisa diverifikasi." },
];

const learningPaths = [
  {
    title: "AI Automation Path",
    steps: ["Prompting", "OpenClaw", "Tool API", "Workflow"],
    text: "Jalur untuk kreator dan operator yang ingin membuat agent kerja harian.",
  },
  {
    title: "PromptOps Path",
    steps: ["SOP", "Eval", "Template", "Team Ops"],
    text: "Jalur untuk bisnis kecil yang butuh sistem prompt dan quality control.",
  },
  {
    title: "Content System Path",
    steps: ["Riset", "Copy", "Calendar", "Distribusi"],
    text: "Jalur untuk membangun pipeline konten dengan bantuan AI.",
  },
];

const trustStats = [
  { icon: Users, label: "Peserta aktif", value: "42+" },
  { icon: BookOpen, label: "Materi", value: "18" },
  { icon: Clock3, label: "Target approve", value: "<2j" },
  { icon: Award, label: "Sertifikat", value: "Verified" },
];

const partners = ["Solivate", "OpenClaw", "Creator Ops", "AI Builder", "Prompt Lab"];

const testimonials = [
  {
    name: "Raka Pratama",
    role: "Freelance Automation Builder",
    text: "Yang paling membantu itu alurnya jelas. Dari setup sampai agent pertama jalan, tidak lompat-lompat.",
  },
  {
    name: "Dina Safitri",
    role: "Content Operator",
    text: "Materinya pendek tapi bisa langsung dipakai. Setelah approve, semua progress dan file latihan gampang dicari.",
  },
  {
    name: "Bayu Nugroho",
    role: "Small Business Owner",
    text: "QRIS manual tetap terasa rapi karena status pembayaran jelas, tidak perlu nanya admin berkali-kali.",
  },
];

const faqs = [
  ["Apakah ini live class?", "V1 fokus ke materi terstruktur. Link Zoom/Meet bisa ditaruh sebagai materi eksternal."],
  ["Bagaimana pembayaran diverifikasi?", "Peserta upload bukti QRIS. Admin approve/reject dari dashboard, semua aksi masuk audit log."],
  ["Kalau bukti bayar salah?", "Admin reject dengan alasan, peserta bisa upload ulang tanpa membuat enrollment baru."],
];

export default function Home() {
  return (
    <PublicPage>
      <div className="bg-[#f3ff37] px-4 py-2 text-center text-sm font-black text-[#071011]">
        Batch OpenClaw trial dibuka. Kuota terbatas, pembayaran via QRIS manual.
      </div>

      <section className="grid min-h-[calc(100vh-104px)] w-full gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-center lg:px-8">
        <article className="relative overflow-hidden rounded-[30px] border-2 border-[#f3ff37] bg-[#f4f0dc] p-5 text-[#071011] shadow-[0_30px_100px_rgba(0,0,0,.42)] sm:p-8">
          <div className="absolute right-[-68px] top-10 h-24 w-[360px] rotate-12 bg-[#ff4d2e] text-center text-sm font-black uppercase tracking-[0.24em] text-white shadow-xl">
            <span className="block translate-y-9">5 Seat Only</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-[repeating-linear-gradient(135deg,rgba(7,16,17,.08)_0_12px,transparent_12px_24px)]" />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#071011] bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] shadow-[5px_5px_0_#071011]">
                <Sparkles className="h-4 w-4 text-[#ff4d2e]" />
                NaikLevel AI
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#071011] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#f3ff37]">
                <Ticket className="h-4 w-4" />
                Member LMS
              </div>
            </div>

            <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_250px] lg:items-end">
              <div>
                <p className="mb-4 max-w-md text-sm font-black uppercase tracking-[0.28em] text-[#0d7d78]">
                  OpenClaw Starter Class
                </p>
                <h1 className="max-w-3xl text-6xl font-black leading-[0.9] tracking-[-0.04em] sm:text-7xl lg:text-[5.45rem]">
                  Kelas
                  <span className="mt-2 block w-fit -rotate-1 bg-[#f3ff37] px-3 pb-2 pt-1 text-[#071011] shadow-[8px_8px_0_#071011]">
                    OpenClaw
                  </span>
                  <span className="block">dari Nol</span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg font-black leading-8 text-[#243131] sm:text-xl">
                  Belajar setup AI agent dari kosong sampai bisa jalan, dengan akses member,
                  status pembayaran, materi, progress, dan sertifikat dalam satu platform.
                </p>
              </div>

              <div className="hidden w-[250px] rounded-[28px] border-2 border-[#071011] bg-[#071011] p-4 text-white shadow-[10px_10px_0_#00f5d4] lg:block">
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#f3ff37] text-[#071011]">
                      <Bot className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.26em] text-[#00f5d4]">Member Flow</p>
                      <h2 className="text-lg font-black">Pending → Active</h2>
                    </div>
                  </div>
                </div>
                <div className="mt-5 space-y-3 font-mono text-[11px] leading-6 text-zinc-200">
                  <TerminalLine command="register user" result="email verified" />
                  <TerminalLine command="upload proof" result="pending verify" />
                  <TerminalLine command="admin approve" result="materi terbuka" />
                </div>
              </div>
            </div>

            <div className="mt-7 grid gap-5 lg:grid-cols-[.85fr_1.15fr] lg:items-stretch">
              <div className="rounded-[28px] border-2 border-[#071011] bg-[#ff4d2e] p-5 text-white shadow-[8px_8px_0_#071011]">
                <p className="text-xs font-black uppercase tracking-[0.26em] text-white/75">Harga awal</p>
                <p className="mt-1 text-2xl font-black text-white/70 line-through">Rp49.000</p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-7xl font-black leading-none tracking-[-0.06em] text-[#f3ff37]">39</span>
                  <span className="pb-2 text-4xl font-black text-[#f3ff37]">rb</span>
                </div>
                <p className="mt-3 rounded-full bg-[#071011] px-4 py-2 text-sm font-black text-[#f3ff37]">
                  Diskon untuk 5 orang pertama
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {outcomes.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border-2 border-[#071011]/15 bg-white/75 p-4 text-sm font-black leading-6">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0d7d78]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-2">
                <Link
                  href="/register"
                  className="group inline-flex min-h-14 flex-1 items-center justify-center gap-3 rounded-2xl bg-[#071011] px-6 py-4 text-base font-black text-white shadow-[6px_6px_0_#f3ff37] transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#f3ff37]"
                >
                  Ambil Seat 39rb
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex min-h-14 flex-1 items-center justify-center gap-3 rounded-2xl border-2 border-[#071011] bg-white px-6 py-4 text-base font-black text-[#071011] transition hover:-translate-y-1 hover:bg-[#00f5d4]"
                >
                  <Users className="h-5 w-5" />
                  Login Member
                </Link>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-4">
              {trustStats.map((item) => (
                <MiniStat key={item.label} icon={item.icon} label={item.label} value={item.value} />
              ))}
            </div>
          </div>
        </article>

        <aside className="relative overflow-hidden rounded-[30px] border border-white/15 bg-white/[0.07] p-5 shadow-[0_24px_80px_rgba(0,0,0,.35)] backdrop-blur-xl sm:p-6">
          <div className="absolute inset-x-0 top-0 h-2 bg-[linear-gradient(90deg,#f3ff37,#00f5d4,#ff4d2e)]" />
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[#00f5d4]">LMS System</p>
              <h2 className="mt-2 text-3xl font-black">Member Area</h2>
            </div>
            <Rocket className="h-9 w-9 text-[#f3ff37]" />
          </div>
          <div className="mt-6 rounded-3xl bg-[#f3ff37] p-5 text-[#071011]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-black uppercase tracking-[0.18em]">Manual Payment</span>
              <BadgePercent className="h-6 w-6" />
            </div>
            <p className="mt-3 text-5xl font-black tracking-[-0.05em]">QRIS</p>
            <p className="mt-2 text-sm font-bold">Upload bukti, approve admin, akses materi otomatis.</p>
          </div>

          <div className="mt-5 space-y-3">
            <SideNote icon={ShieldCheck} title="Auth & role" text="Student dan admin punya workspace masing-masing." />
            <SideNote icon={MessageCircle} title="Payment queue" text="Bukti bayar masuk ke antrian verifikasi admin." />
            <SideNote icon={Gift} title="Progress & sertifikat" text="Materi selesai tercatat dan sertifikat bisa diverifikasi." />
          </div>

          <Link
            href="/dashboard"
            className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 font-black text-[#071011] transition hover:-translate-y-1 hover:bg-[#00f5d4]"
          >
            Preview Dashboard
            <ArrowRight className="h-5 w-5" />
          </Link>
        </aside>
      </section>

      <section id="alur" className="w-full border-y border-white/10 bg-black/15 px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro label="Platform Flow" title="Bukan cuma landing page. Ini alur LMS end-to-end." />
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {platformFlow.map((item) => (
            <div key={item.step} className="rounded-[26px] border border-white/15 bg-white/[0.07] p-5 backdrop-blur">
              <p className="text-xs font-black text-[#f3ff37]">{item.step}</p>
              <h3 className="mt-2 text-xl font-black">{item.title}</h3>
              <p className="mt-2 text-sm font-semibold leading-6 text-white/60">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro label="Learning Path" title="Pilih jalur belajar tanpa bingung mulai dari mana." />
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {learningPaths.map((path) => (
            <div key={path.title} className="rounded-[28px] border-2 border-[#f3ff37]/70 bg-[#f4f0dc] p-5 text-[#071011] shadow-[8px_8px_0_rgba(243,255,55,.24)]">
              <h3 className="text-2xl font-black tracking-[-0.04em]">{path.title}</h3>
              <p className="mt-3 text-sm font-bold leading-6 text-[#4d5a5c]">{path.text}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {path.steps.map((step, index) => (
                  <span key={step} className="inline-flex items-center gap-2 rounded-full border-2 border-[#071011]/15 bg-white px-3 py-2 text-xs font-black">
                    {index + 1}. {step}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="kelas" className="w-full px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro label="Katalog" title="Kelas NaikLevel AI" action={<Link href="/admin/kelas" className="font-black text-[#f3ff37]">Kelola kelas →</Link>} />
        <div className="mt-6 grid gap-3 rounded-[26px] border border-white/12 bg-white/[0.06] p-3 md:grid-cols-[1fr_auto]">
          <div className="rounded-2xl border border-white/10 bg-[#071011] px-4 py-3 text-sm font-black text-white/45">
            Search kelas, kategori, atau mentor
          </div>
          <div className="flex flex-wrap gap-2">
            {["Semua", "Beginner", "AI Automation", "Operations", "Creator"].map((filter) => (
              <span key={filter} className="rounded-2xl border border-white/12 px-4 py-3 text-xs font-black text-white/70">
                {filter}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section className="w-full border-y border-white/10 bg-black/20 px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro label="Trust" title="Dibangun untuk workflow belajar yang bisa diaudit." />
        <div className="mt-6 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-[28px] bg-[#f3ff37] p-6 text-[#071011]">
            <p className="text-xs font-black uppercase tracking-[0.24em]">Hiring / ecosystem signals</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {partners.map((partner) => (
                <div key={partner} className="rounded-2xl border-2 border-[#071011]/15 bg-white px-4 py-3 text-sm font-black">
                  {partner}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-[26px] border border-white/15 bg-white/[0.07] p-5">
                <div className="flex gap-1 text-[#f3ff37]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-[#f3ff37]" />
                  ))}
                </div>
                <p className="mt-4 text-sm font-semibold leading-6 text-white/70">{item.text}</p>
                <p className="mt-5 font-black">{item.name}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#00f5d4]">{item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="w-full border-t border-white/10 bg-white/[0.03] px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro label="FAQ" title="Yang biasanya ditanyakan peserta" />
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {faqs.map(([question, answer]) => (
            <div key={question} className="rounded-[26px] border border-white/15 bg-white/[0.07] p-5 backdrop-blur">
              <h3 className="font-black text-white">{question}</h3>
              <p className="mt-3 text-sm font-semibold leading-6 text-white/60">{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 rounded-[30px] border-2 border-[#f3ff37] bg-[#f4f0dc] p-6 text-[#071011] shadow-[0_30px_100px_rgba(0,0,0,.35)] lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#0d7d78]">Mulai belajar</p>
            <h2 className="mt-2 text-4xl font-black tracking-[-0.05em]">Ambil kelas pertama dan buka dashboard member.</h2>
            <p className="mt-3 max-w-2xl text-sm font-bold leading-6 text-[#4d5a5c]">
              Register, checkout QRIS, upload bukti, lalu akses materi setelah admin approve.
            </p>
          </div>
          <Link href="/register" className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-[#071011] px-6 py-4 font-black text-white shadow-[6px_6px_0_#ff4d2e]">
            Daftar sekarang
          </Link>
        </div>
      </section>

    </PublicPage>
  );
}

function SectionIntro({
  label,
  title,
  action,
}: {
  label: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.28em] text-[#00f5d4]">{label}</p>
        <h2 className="mt-2 text-4xl font-black tracking-[-0.05em]">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function TerminalLine({ command, result }: { command: string; result: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.06] px-3 py-2">
      <span className="text-[#f3ff37]">$</span> {command}
      <span className="block break-words pl-4 text-[#00f5d4]">done: {result}</span>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-2xl border-2 border-[#071011]/15 bg-[#071011] p-4 text-white">
      <Icon className="h-5 w-5 text-[#f3ff37]" />
      <p className="mt-3 text-[10px] font-black uppercase tracking-[0.18em] text-white/45">{label}</p>
      <p className="mt-1 text-base font-black">{value}</p>
    </div>
  );
}

function SideNote({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-black/20 p-4">
      <Icon className="mt-1 h-5 w-5 shrink-0 text-[#f3ff37]" />
      <div>
        <h3 className="font-black">{title}</h3>
        <p className="mt-1 text-sm font-semibold leading-6 text-white/65">{text}</p>
      </div>
    </div>
  );
}
