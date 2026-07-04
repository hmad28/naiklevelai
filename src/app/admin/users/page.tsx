import { Badge, PageTitle, Panel, SectionHeader } from "@/components/ui";

const users = [
  ["Matt", "admin", "active"],
  ["Raka Pratama", "student", "active"],
  ["Dina Safitri", "student", "active"],
  ["Bayu Nugroho", "student", "active"],
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageTitle title="Manajemen user" description="Kelola role, suspend akun, dan reset password user." />
      <Panel>
        <SectionHeader title="Users" description="RBAC wajib ditegakkan di API produksi." />
        <div className="divide-y divide-slate-200">
          {users.map(([name, role, status]) => (
            <div key={name} className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="font-semibold text-slate-950">{name}</p>
                <p className="text-sm text-slate-500">{role}</p>
              </div>
              <Badge tone={status === "active" ? "emerald" : "red"}>{status}</Badge>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
