import Link from "next/link";
import { Eye } from "lucide-react";
import { PageTitle, Panel, SectionHeader, StatusBadge } from "@/components/ui";
import { enrollments, formatRupiah } from "@/lib/data";

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Verifikasi pembayaran"
        description="Approve membuka akses materi. Reject wajib menyimpan alasan untuk peserta dan audit log."
      />
      <Panel>
        <SectionHeader title="Pending dan riwayat" description="Search/filter status siap dihubungkan ke API." />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Peserta</th>
                <th className="px-5 py-3">Upload</th>
                <th className="px-5 py-3">Nominal</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-950">{enrollment.user}</p>
                    <p className="text-xs text-slate-500">{enrollment.courseTitle}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{enrollment.uploadedAt}</td>
                  <td className="px-5 py-4 font-medium">{formatRupiah(enrollment.amountExpected)}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={enrollment.status} />
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/pembayaran/${enrollment.id}`}
                      className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 font-semibold"
                    >
                      <Eye aria-hidden size={15} />
                      Detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
