import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { reviewPayment } from "./actions";

export const dynamic = "force-dynamic";

type PaymentRequest = {
  id: string;
  user_email: string;
  user_name: string | null;
  material_slug: string;
  status: "pending" | "approved" | "rejected";
  proof_path: string;
  submitted_at: string;
  reviewed_at: string | null;
  proofUrl?: string;
};

function allowedAdmins() {
  return new Set((process.env.ADMIN_EMAILS ?? "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean));
}

export default async function AccessAdminPage() {
  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();
  if (!supabase || !admin) return <AdminSetupRequired />;

  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email || !allowedAdmins().has(user.email.toLowerCase())) notFound();

  const { data } = await admin.from("material_access").select("*").order("submitted_at", { ascending: false });
  const requests = await Promise.all(((data ?? []) as PaymentRequest[]).map(async (item) => {
    const { data: signed } = await admin.storage.from("payment-proofs").createSignedUrl(item.proof_path, 3600);
    return { ...item, proofUrl: signed?.signedUrl };
  }));
  const pending = requests.filter((item) => item.status === "pending");

  return (
    <main className="admin-page">
      <header className="admin-header"><Link href="/">NAIKLEVEL<b>AI</b>↑</Link><div><span>ADMIN / ACCESS CONTROL</span><b>{user.email}</b></div></header>
      <section className="admin-hero"><div><span>PAYMENT QUEUE / MANUAL REVIEW</span><h1>Verify.<br /><em>Unlock.</em></h1></div><div className="admin-count"><strong>{String(pending.length).padStart(2, "0")}</strong><span>WAITING<br />FOR REVIEW</span></div></section>
      <section className="admin-requests">
        <div className="admin-section-title"><h2>Permintaan akses</h2><span>{requests.length} TOTAL</span></div>
        {requests.length === 0 ? <div className="admin-empty">Belum ada bukti pembayaran yang masuk.</div> : requests.map((request) => (
          <article className={`access-request request-${request.status}`} key={request.id}>
            <div className="request-status"><span>{request.status.toUpperCase()}</span><small>{new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(new Date(request.submitted_at))}</small></div>
            <div className="request-person"><b>{request.user_name || "Learner"}</b><span>{request.user_email}</span><small>{request.material_slug}</small></div>
            <div className="request-proof">{request.proofUrl ? <a href={request.proofUrl} target="_blank" rel="noreferrer">LIHAT BUKTI ↗</a> : <span>BUKTI TIDAK TERSEDIA</span>}</div>
            <div className="request-actions">
              <form action={reviewPayment}><input type="hidden" name="id" value={request.id} /><button name="decision" value="approved">APPROVE ✓</button></form>
              <form action={reviewPayment}><input type="hidden" name="id" value={request.id} /><button name="decision" value="rejected">REJECT ×</button></form>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

function AdminSetupRequired() {
  return <main className="admin-page"><div className="admin-empty"><b>SUPABASE BELUM DIKONFIGURASI</b><p>Isi environment variables dan jalankan migration sebelum membuka admin panel.</p></div></main>;
}
