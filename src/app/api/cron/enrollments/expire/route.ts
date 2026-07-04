import { and, eq, lt } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { auditLogs, enrollments } from "@/db/schema";

export async function POST(request: NextRequest) {
  return expirePendingEnrollments(request);
}

export async function GET(request: NextRequest) {
  return expirePendingEnrollments(request);
}

async function expirePendingEnrollments(request: NextRequest) {
  const expectedSecret = process.env.CRON_SECRET;
  const providedSecret = request.headers.get("x-cron-secret");
  const isVercelCron = request.headers.get("user-agent") === "vercel-cron/1.0";

  if (expectedSecret && providedSecret !== expectedSecret && !isVercelCron) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = getDb();
  const expired = await db
    .update(enrollments)
    .set({ status: "expired", updatedAt: new Date() })
    .where(and(eq(enrollments.status, "pending_payment"), lt(enrollments.expiresAt, new Date())))
    .returning({ id: enrollments.id });

  if (expired.length > 0) {
    await db.insert(auditLogs).values(
      expired.map((row) => ({
        actorId: null,
        action: "enrollment.expired",
        targetType: "enrollment",
        targetId: row.id,
        metadata: { source: "cron" },
      })),
    );
  }

  return NextResponse.json({ expired: expired.length });
}
