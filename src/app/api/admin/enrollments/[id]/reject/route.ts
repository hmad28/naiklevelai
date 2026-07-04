import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { auditLogs, enrollments } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { rejectEnrollmentSchema } from "@/lib/validation";

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(request);
  if (auth.response) return auth.response;

  const isForm = request.headers.get("content-type")?.includes("application/x-www-form-urlencoded") ||
    request.headers.get("content-type")?.includes("multipart/form-data");
  const payload = isForm
    ? Object.fromEntries((await request.formData()).entries())
    : await request.json().catch(() => ({}));
  const parsed = rejectEnrollmentSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Alasan reject wajib diisi." }, { status: 400 });
  }

  const { id } = await context.params;
  const db = getDb();
  const [current] = await db.select().from(enrollments).where(eq(enrollments.id, id)).limit(1);

  if (!current) {
    return NextResponse.json({ error: "Enrollment tidak ditemukan." }, { status: 404 });
  }

  const [updated] = await db
    .update(enrollments)
    .set({
      status: "rejected",
      verifiedBy: auth.session.id,
      verifiedAt: new Date(),
      rejectionReason: parsed.data.reason,
      updatedAt: new Date(),
    })
    .where(eq(enrollments.id, id))
    .returning();

  await db.insert(auditLogs).values({
    actorId: auth.session.id,
    action: "enrollment.rejected",
    targetType: "enrollment",
    targetId: id,
    metadata: { previousStatus: current.status, reason: parsed.data.reason },
  });

  if (isForm) {
    return NextResponse.redirect(new URL(`/admin/pembayaran/${id}`, request.url), { status: 303 });
  }

  return NextResponse.json({ enrollment: updated });
}
