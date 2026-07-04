import { Badge, PageTitle, Panel, SectionHeader, StatusBadge } from "@/components/ui";
import { formatRupiah, getEnrollment } from "@/lib/data";

export default async function PaymentDetailPage({ params }: PageProps<"/admin/pembayaran/[id]">) {
  const { id } = await params;
  const enrollment = getEnrollment(id);

  return (
    <div className="space-y-6">
      <PageTitle
        title="Detail verifikasi"
        description="Tinjau bukti bayar, nominal, dan identitas peserta sebelum approve/reject."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Panel className="p-5">
          <div className="grid min-h-[420px] place-items-center rounded-lg bg-slate-100">
            <div className="rounded-lg bg-white p-6 text-center shadow-sm">
              <p className="font-semibold text-slate-950">Preview bukti bayar</p>
              <p className="mt-2 text-sm text-slate-500">{enrollment.proofUrl}</p>
            </div>
          </div>
        </Panel>
        <Panel>
          <SectionHeader title={enrollment.user} description={enrollment.email} />
          <div className="grid gap-4 p-5 text-sm">
            <div>
              <p className="text-slate-500">Kelas</p>
              <p className="font-semibold text-slate-950">{enrollment.courseTitle}</p>
            </div>
            <div>
              <p className="text-slate-500">Nominal expected</p>
              <p className="font-semibold text-slate-950">{formatRupiah(enrollment.amountExpected)}</p>
            </div>
            <div>
              <p className="text-slate-500">Status</p>
              <div className="mt-1">
                <StatusBadge status={enrollment.status} />
              </div>
            </div>
            {enrollment.rejectionReason ? (
              <Badge tone="red">{enrollment.rejectionReason}</Badge>
            ) : null}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <form action={`/api/admin/enrollments/${enrollment.id}/approve`} method="post">
              <button className="h-10 w-full rounded-md bg-emerald-700 text-sm font-semibold text-white">
                Approve
              </button>
              </form>
              <form action={`/api/admin/enrollments/${enrollment.id}/reject`} method="post">
              <input type="hidden" name="reason" value="Nominal salah atau bukti tidak valid" />
              <button className="h-10 w-full rounded-md border border-red-200 text-sm font-semibold text-red-700">
                Reject
              </button>
              </form>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
