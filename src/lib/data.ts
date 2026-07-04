import {
  BookOpen,
  CircleDollarSign,
  Clock3,
  FileText,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

export type EnrollmentStatus =
  | "pending_payment"
  | "pending_verification"
  | "active"
  | "rejected"
  | "expired";

export type CourseStatus = "draft" | "published" | "archived";

export type Course = {
  id: string;
  title: string;
  slug: string;
  description: string;
  outcome: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  instructor: string;
  rating: number;
  price: number;
  quota: number;
  quotaTaken: number;
  status: CourseStatus;
  duration: string;
  lessons: number;
  progress?: number;
};

export type Material = {
  id: string;
  title: string;
  type: "video" | "pdf" | "text" | "link";
  duration: string;
  preview?: boolean;
  completed?: boolean;
};

export type Module = {
  id: string;
  title: string;
  materials: Material[];
};

export type Enrollment = {
  id: string;
  user: string;
  email: string;
  courseSlug: string;
  courseTitle: string;
  status: EnrollmentStatus;
  amountExpected: number;
  uploadedAt: string;
  expiresAt: string;
  proofUrl: string;
  rejectionReason?: string;
};

export const courses: Course[] = [
  {
    id: "course-openclaw",
    title: "Kelas OpenClaw dari Nol",
    slug: "openclaw-dari-nol",
    description:
      "Bangun agent workflow dari setup sampai deploy dengan studi kasus otomatisasi nyata untuk kreator dan operator.",
    outcome:
      "Peserta dapat membuat agent, menghubungkan tool, dan menjalankan workflow produksi kecil secara mandiri.",
    category: "AI Automation",
    level: "Beginner",
    instructor: "Matt NaikLevel",
    rating: 4.9,
    price: 39000,
    quota: 25,
    quotaTaken: 18,
    status: "published",
    duration: "4 jam",
    lessons: 18,
    progress: 64,
  },
  {
    id: "course-promptops",
    title: "PromptOps untuk Bisnis Kecil",
    slug: "promptops-bisnis-kecil",
    description:
      "Framework prompt, SOP, dan template operasional untuk mempercepat riset, konten, dan customer support.",
    outcome:
      "Peserta punya playbook prompt reusable dan sistem evaluasi output untuk tim kecil.",
    category: "Operations",
    level: "Beginner",
    instructor: "Matt NaikLevel",
    rating: 4.8,
    price: 59000,
    quota: 30,
    quotaTaken: 30,
    status: "published",
    duration: "3.5 jam",
    lessons: 14,
    progress: 100,
  },
  {
    id: "course-ai-content",
    title: "AI Content System",
    slug: "ai-content-system",
    description:
      "Bangun mesin konten mingguan dari ide, riset, copywriting, sampai kalender publikasi multi-channel.",
    outcome:
      "Peserta dapat membuat pipeline konten konsisten tanpa bergantung pada spreadsheet manual.",
    category: "Creator",
    level: "Intermediate",
    instructor: "Matt NaikLevel",
    rating: 4.7,
    price: 79000,
    quota: 20,
    quotaTaken: 6,
    status: "published",
    duration: "5 jam",
    lessons: 21,
    progress: 22,
  },
];

export const modules: Module[] = [
  {
    id: "m1",
    title: "Fondasi OpenClaw",
    materials: [
      {
        id: "mat-setup",
        title: "Setup workspace dan akun",
        type: "video",
        duration: "12 menit",
        preview: true,
        completed: true,
      },
      {
        id: "mat-mental-model",
        title: "Mental model agent workflow",
        type: "text",
        duration: "9 menit",
        completed: true,
      },
      {
        id: "mat-security",
        title: "Checklist keamanan API key",
        type: "pdf",
        duration: "7 menit",
      },
    ],
  },
  {
    id: "m2",
    title: "Build Agent Pertama",
    materials: [
      {
        id: "mat-tools",
        title: "Menghubungkan tool dan command",
        type: "video",
        duration: "18 menit",
      },
      {
        id: "mat-workflow",
        title: "Workflow riset otomatis",
        type: "video",
        duration: "22 menit",
      },
      {
        id: "mat-repo",
        title: "Template repo latihan",
        type: "link",
        duration: "5 menit",
      },
    ],
  },
  {
    id: "m3",
    title: "Deploy dan Operasi",
    materials: [
      {
        id: "mat-deploy",
        title: "Deploy workflow produksi kecil",
        type: "video",
        duration: "24 menit",
      },
      {
        id: "mat-debug",
        title: "Debugging dan audit log",
        type: "text",
        duration: "11 menit",
      },
    ],
  },
];

export const enrollments: Enrollment[] = [
  {
    id: "enr-001",
    user: "Raka Pratama",
    email: "raka@example.com",
    courseSlug: "openclaw-dari-nol",
    courseTitle: "Kelas OpenClaw dari Nol",
    status: "pending_verification",
    amountExpected: 39003,
    uploadedAt: "4 Jul 2026, 09:12",
    expiresAt: "5 Jul 2026, 09:12",
    proofUrl: "IMG-QRIS-001.webp",
  },
  {
    id: "enr-002",
    user: "Dina Safitri",
    email: "dina@example.com",
    courseSlug: "ai-content-system",
    courseTitle: "AI Content System",
    status: "active",
    amountExpected: 79017,
    uploadedAt: "3 Jul 2026, 18:45",
    expiresAt: "4 Jul 2026, 18:45",
    proofUrl: "IMG-QRIS-002.webp",
  },
  {
    id: "enr-003",
    user: "Bayu Nugroho",
    email: "bayu@example.com",
    courseSlug: "promptops-bisnis-kecil",
    courseTitle: "PromptOps untuk Bisnis Kecil",
    status: "rejected",
    amountExpected: 59021,
    uploadedAt: "3 Jul 2026, 12:30",
    expiresAt: "4 Jul 2026, 12:30",
    proofUrl: "IMG-QRIS-003.webp",
    rejectionReason: "Nominal tidak sesuai",
  },
];

export const auditLogs = [
  {
    action: "enrollment.approved",
    actor: "Matt",
    target: "Dina Safitri - AI Content System",
    time: "3 Jul 2026, 19:04",
  },
  {
    action: "enrollment.rejected",
    actor: "Matt",
    target: "Bayu Nugroho - PromptOps",
    time: "3 Jul 2026, 12:48",
  },
  {
    action: "course.updated",
    actor: "Matt",
    target: "Kelas OpenClaw dari Nol",
    time: "2 Jul 2026, 21:10",
  },
];

export const publicNav = [
  { href: "/", label: "Katalog" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/admin", label: "Admin" },
];

export const studentNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/kelas/openclaw-dari-nol", label: "Kelas Saya", icon: BookOpen },
  {
    href: "/dashboard/kelas/openclaw-dari-nol/checkout",
    label: "Pembayaran",
    icon: CircleDollarSign,
  },
  { href: "/dashboard/sertifikat", label: "Sertifikat", icon: GraduationCap },
  { href: "/dashboard/profil", label: "Profil", icon: Settings },
];

export const adminNav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/kelas", label: "Kelas", icon: BookOpen },
  { href: "/admin/pembayaran", label: "Verifikasi Pembayaran", icon: ShieldCheck },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/laporan", label: "Laporan", icon: ListChecks },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
  { href: "/admin/audit-log", label: "Audit Log", icon: FileText },
];

export const metrics = {
  revenue: 177020,
  activeStudents: 42,
  pendingPayments: 7,
  averageVerification: "1j 18m",
  reminders: 3,
};

export function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug) ?? courses[0];
}

export function getEnrollment(id: string) {
  return enrollments.find((enrollment) => enrollment.id === id) ?? enrollments[0];
}

export function getMaterial(id: string) {
  return modules.flatMap((module) => module.materials).find((material) => material.id === id);
}

export const upcomingTasks = [
  { label: "Auto-expire pending_payment lewat 24 jam", due: "Cron harian", icon: Clock3 },
  { label: "Reminder admin untuk pending_verification > 2 jam", due: "Queue email/WA", icon: ShieldCheck },
  { label: "Export CSV peserta per kelas", due: "Admin action", icon: FileText },
];
