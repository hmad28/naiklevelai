import { CircleDollarSign, GraduationCap, TimerReset } from "lucide-react";
import { PageTitle, Panel, SectionHeader, StatCard } from "@/components/ui";
import { formatRupiah, metrics } from "@/lib/data";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageTitle title="Laporan" description="Revenue, conversion, completion, dan export CSV." />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Revenue" value={formatRupiah(metrics.revenue)} helper="Approved only" icon={CircleDollarSign} />
        <StatCard label="Completion rate" value="38%" helper="Progress 100%" icon={GraduationCap} />
        <StatCard label="Payment completion" value="71%" helper="pending_payment ke upload" icon={TimerReset} />
      </div>
      <Panel>
        <SectionHeader title="Grafik pendaftaran" description="Placeholder area untuk chart harian/mingguan." />
        <div className="grid h-64 place-items-center p-5 text-sm text-slate-500">
          Chart revenue dan enrollment per hari
        </div>
      </Panel>
    </div>
  );
}
