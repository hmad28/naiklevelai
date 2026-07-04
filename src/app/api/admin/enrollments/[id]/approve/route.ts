import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { auditLogs, enrollments } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(request);
  if (auth.response) return auth.response;

  const { id } = await context.params;
  const db = getDb();
  const [current] = await db.select().from(enrollments).where(eq(enrollments.id, id)).limit(1);

  if (!current) {
    return NextResponse.json({ error: "Enrollment tidak ditemukan." }, { status: 404 });
  }

  const isForm = request.headers.get("content-type")?.includes("application/x-www-form-urlencoded") ||
    request.headers.get("content-type")?.includes("multipart/form-data");

  if (current.status === "active") {
    if (isForm) {
      return NextResponse.redirect(new URL(`/admin/pembayaran/${id}`, request.url), { status: 303 });
    }

    return NextResponse.json({ enrollment: current, idempotent: true });
  }

  const [updated] = await db
    .update(enrollments)
    .set({
      status: "active",
      verifiedBy: auth.session.id,
      verifiedAt: new Date(),
      rejectionReason: null,
      updatedAt: new Date(),
    })
    .where(eq(enrollments.id, id))
    .returning();

  await db.insert(auditLogs).values({
    actorId: auth.session.id,
    action: "enrollment.approved",
    targetType: "enrollment",
    targetId: id,
    metadata: { previousStatus: current.status },
  });

  if (isForm) {
    return NextResponse.redirect(new URL(`/admin/pembayaran/${id}`, request.url), { status: 303 });
  }

  return NextResponse.json({ enrollment: updated });
}
