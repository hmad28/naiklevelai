import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { ArrowRight, CheckCircle2, Clock3, XCircle } from "lucide-react";
import type { EnrollmentStatus } from "@/lib/data";

export function Badge({
  children,
  tone = "slate",
}: {
  children: ReactNode;
  tone?: "emerald" | "amber" | "red" | "blue" | "slate";
}) {
  const tones = {
    emerald: "border-[#00a59a] bg-white text-[#007f79]",
    amber: "border-[#071011] bg-[#f3ff37] text-[#071011]",
    red: "border-[#071011] bg-[#ff4d2e] text-white",
    blue: "border-[#071011] bg-[#00f5d4] text-[#071011]",
    slate: "border-[#071011]/20 bg-white/80 text-[#071011]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border-2 px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const variants = {
    primary:
      "bg-[#071011] text-white shadow-[5px_5px_0_#f3ff37] hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#f3ff37]",
    secondary:
      "border-2 border-[#071011] bg-white text-[#071011] hover:-translate-y-0.5 hover:bg-[#00f5d4]",
    ghost: "text-[#071011] hover:bg-[#f3ff37]",
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-black transition ${variants[variant]}`}
    >
      {children}
      {variant === "primary" ? <ArrowRight aria-hidden size={16} /> : null}
    </Link>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-[26px] border-2 border-[#071011]/15 bg-[#f4f0dc] shadow-[8px_8px_0_rgba(7,16,17,.14)] ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 border-b-2 border-[#071011]/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-black text-[#071011]">{title}</h2>
        {description ? <p className="mt-1 text-sm font-semibold leading-6 text-[#4d5a5c]">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  helper,
  icon: Icon,
}: {
  label: string;
  value: string;
  helper: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <Panel className="bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0d7d78]">{label}</p>
          <p className="mt-1 text-2xl font-black tracking-[-0.04em] text-[#071011] sm:mt-2 sm:text-3xl">{value}</p>
          <p className="mt-1 text-xs font-bold text-[#4d5a5c]">{helper}</p>
        </div>
        <span className="rounded-2xl bg-[#f3ff37] p-2.5 text-[#071011] sm:p-3">
          <Icon aria-hidden size={18} />
        </span>
      </div>
    </Panel>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full border-2 border-[#071011]/10 bg-white">
      <div className="h-full rounded-full bg-[#00a59a]" style={{ width: `${value}%` }} />
    </div>
  );
}

export function StatusBadge({ status }: { status: EnrollmentStatus }) {
  const map = {
    pending_payment: { label: "Menunggu bayar", tone: "amber" as const, icon: Clock3 },
    pending_verification: { label: "Menunggu verifikasi", tone: "amber" as const, icon: Clock3 },
    active: { label: "Aktif", tone: "emerald" as const, icon: CheckCircle2 },
    rejected: { label: "Ditolak", tone: "red" as const, icon: XCircle },
    expired: { label: "Expired", tone: "slate" as const, icon: XCircle },
  };
  const item = map[status];
  const Icon = item.icon;

  return (
    <Badge tone={item.tone}>
      <Icon aria-hidden className="mr-1" size={13} />
      {item.label}
    </Badge>
  );
}

export function PageTitle({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-black tracking-[-0.04em] text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/65">{description}</p>
      </div>
      {children}
    </div>
  );
}
