import { count, desc, eq, sql, sum } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { courses, enrollments } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (auth.response) return auth.response;

  const db = getDb();
  const [summary] = await db
    .select({
      revenue: sum(enrollments.amountExpected),
      activeEnrollments: count(),
    })
    .from(enrollments)
    .where(eq(enrollments.status, "active"));

  const byCourse = await db
    .select({
      courseId: courses.id,
      title: courses.title,
      revenue: sum(enrollments.amountExpected),
      enrollments: count(),
    })
    .from(enrollments)
    .innerJoin(courses, eq(enrollments.courseId, courses.id))
    .where(eq(enrollments.status, "active"))
    .groupBy(courses.id, courses.title)
    .orderBy(desc(sql`sum(${enrollments.amountExpected})`));

  return NextResponse.json({ summary, byCourse });
}
