import { CircleDollarSign, Clock3, ShieldAlert, Users } from "lucide-react";
import { Badge, PageTitle, Panel, SectionHeader, StatCard, StatusBadge } from "@/components/ui";
import { enrollments, formatRupiah, metrics, upcomingTasks } from "@/lib/data";

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Admin overview"
        description="Ringkasan revenue, peserta, queue verifikasi, dan pekerjaan sistem untuk NaikLevel AI."
      />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard
          label="Revenue approved"
          value={formatRupiah(metrics.revenue)}
          helper="Hanya enrollment active"
          icon={CircleDollarSign}
        />
        <StatCard
          label="Peserta aktif"
          value={`${metrics.activeStudents}`}
          helper="Akun tidak suspended"
          icon={Users}
        />
        <StatCard
          label="Pending"
          value={`${metrics.pendingPayments}`}
          helper="Butuh verifikasi"
          icon={ShieldAlert}
        />
        <StatCard
          label="Avg verifikasi"
          value={metrics.averageVerification}
          helper="Target < 2 jam"
          icon={Clock3}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Panel>
          <SectionHeader
            title="Queue verifikasi terbaru"
            description="Prioritas dari upload terlama. Approve/reject wajib idempotent di API produksi."
          />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Peserta</th>
                  <th className="px-5 py-3">Kelas</th>
                  <th className="px-5 py-3">Nominal</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {enrollments.map((enrollment) => (
                  <tr key={enrollment.id}>
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-950">{enrollment.user}</p>
                      <p className="text-xs text-slate-500">{enrollment.email}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{enrollment.courseTitle}</td>
                    <td className="px-5 py-4 font-medium">{formatRupiah(enrollment.amountExpected)}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={enrollment.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel>
          <SectionHeader title="Automation backlog" description="Siap untuk cron dan notification worker." />
          <div className="grid gap-3 p-5">
            {upcomingTasks.map((task) => {
              const Icon = task.icon;
              return (
                <div key={task.label} className="flex gap-3 rounded-md bg-slate-50 p-3">
                  <Icon aria-hidden className="mt-0.5 text-emerald-700" size={18} />
                  <div>
                    <p className="text-sm font-medium text-slate-950">{task.label}</p>
                    <p className="mt-1 text-xs text-slate-500">{task.due}</p>
                  </div>
                </div>
              );
            })}
            <Badge tone="amber">{metrics.reminders} reminder admin hari ini</Badge>
          </div>
        </Panel>
      </div>
    </div>
  );
}
