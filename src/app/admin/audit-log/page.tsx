import { PageTitle, Panel, SectionHeader } from "@/components/ui";
import { auditLogs } from "@/lib/data";

export default function AuditLogPage() {
  return (
    <div className="space-y-6">
      <PageTitle title="Audit log" description="Jejak immutable untuk approve, reject, dan CRUD kritikal." />
      <Panel>
        <SectionHeader title="Aktivitas terbaru" description="Metadata JSONB ditampilkan di detail produksi." />
        <div className="divide-y divide-slate-200">
          {auditLogs.map((log) => (
            <div key={`${log.action}-${log.time}`} className="grid gap-2 p-5 text-sm md:grid-cols-4">
              <p className="font-semibold text-slate-950">{log.action}</p>
              <p className="text-slate-600">{log.actor}</p>
              <p className="text-slate-600 md:col-span-1">{log.target}</p>
              <p className="text-slate-500">{log.time}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
