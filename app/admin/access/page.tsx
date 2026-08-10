import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { listEntitlements } from "@/lib/entitlements";
import { reviewPayment } from "./actions";

export const dynamic = "force-dynamic";

function allowedAdmins() {
  return new Set((process.env.ADMIN_EMAILS ?? "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean));
}

export default async function AccessAdminPage() {
  const session = await auth();
  const email = session?.user?.email?.toLowerCase();
  if (!email) redirect("/login?next=/admin/access");
  if (!allowedAdmins().has(email)) notFound();

  const requests = await listEntitlements();
  const pending = requests.filter((item) => item.status === "pending");

  return (
    <main className="admin-page">
      <header className="admin-header"><Link href="/">NAIKLEVEL<b>AI</b>↑</Link><div><span>ADMIN / ACCESS CONTROL</span><b>{email}</b></div></header>
      <section className="admin-hero"><div><span>PAYMENT QUEUE / MANUAL REVIEW</span><h1>Verify.<br /><em>Unlock.</em></h1></div><div className="admin-count"><strong>{String(pending.length).padStart(2, "0")}</strong><span>WAITING<br />FOR REVIEW</span></div></section>
      <section className="admin-requests">
        <div className="admin-section-title"><h2>Permintaan akses</h2><span>{requests.length} TOTAL</span></div>
        {requests.length === 0 ? <div className="admin-empty">Belum ada konfirmasi pembayaran yang masuk.</div> : requests.map((request) => (
          <article className={`access-request request-${request.status}`} key={request.id}>
            <div className="request-status"><span>{request.status.toUpperCase()}</span><small>{new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(new Date(request.submitted_at))}</small></div>
            <div className="request-person"><b>{request.user_name || "Learner"}</b><span>{request.user_email}</span><small>{request.material_slug}</small></div>
            <div className="request-proof"><a href={`https://wa.me/6285199391215?text=${encodeURIComponent(`Cek pembayaran ebook dari ${request.user_email}`)}`} target="_blank" rel="noreferrer">BUKA WHATSAPP ↗</a></div>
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
