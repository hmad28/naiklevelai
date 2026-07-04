import { and, count, eq, inArray } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { courses, enrollments } from "@/db/schema";
import { requireSession } from "@/lib/auth";
import { enrollmentCreateSchema } from "@/lib/validation";

const seatHoldingStatuses = ["pending_payment", "pending_verification", "active"] as const;

export async function POST(request: NextRequest) {
  const auth = await requireSession(request);
  if (auth.response) return auth.response;

  const isForm = request.headers.get("content-type")?.includes("application/x-www-form-urlencoded") ||
    request.headers.get("content-type")?.includes("multipart/form-data");
  const payload = isForm
    ? Object.fromEntries((await request.formData()).entries())
    : await request.json().catch(() => ({}));
  const parsed = enrollmentCreateSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Course slug tidak valid." }, { status: 400 });
  }

  const db = getDb();
  const [course] = await db
    .select({
      id: courses.id,
      title: courses.title,
      price: courses.price,
      quota: courses.quota,
      status: courses.status,
    })
    .from(courses)
    .where(eq(courses.slug, parsed.data.courseSlug))
    .limit(1);

  if (!course || course.status !== "published") {
    return NextResponse.json({ error: "Kelas tidak tersedia." }, { status: 404 });
  }

  const [taken] = await db
    .select({ value: count() })
    .from(enrollments)
    .where(and(eq(enrollments.courseId, course.id), inArray(enrollments.status, seatHoldingStatuses)));

  if ((taken?.value ?? 0) >= course.quota) {
    return NextResponse.json({ error: "Kuota kelas sudah penuh." }, { status: 409 });
  }

  const uniqueCode = Math.floor(Math.random() * 899) + 101;
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  try {
    const [enrollment] = await db
      .insert(enrollments)
      .values({
        userId: auth.session.id,
        courseId: course.id,
        amountExpected: course.price + uniqueCode,
        expiresAt,
      })
      .returning();

    if (isForm) {
      return NextResponse.redirect(
        new URL(`/dashboard/kelas/${parsed.data.courseSlug}/checkout?enrollment=${enrollment.id}`, request.url),
        { status: 303 },
      );
    }

    return NextResponse.json({ enrollment, courseTitle: course.title }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Kamu sudah punya enrollment untuk kelas ini." }, { status: 409 });
  }
}

export async function GET(request: NextRequest) {
  const auth = await requireSession(request);
  if (auth.response) return auth.response;

  const db = getDb();
  const rows = await db
    .select({
      id: enrollments.id,
      status: enrollments.status,
      amountExpected: enrollments.amountExpected,
      paymentProofUrl: enrollments.paymentProofUrl,
      rejectionReason: enrollments.rejectionReason,
      expiresAt: enrollments.expiresAt,
      createdAt: enrollments.createdAt,
      courseTitle: courses.title,
      courseSlug: courses.slug,
    })
    .from(enrollments)
    .innerJoin(courses, eq(enrollments.courseId, courses.id))
    .where(eq(enrollments.userId, auth.session.id));

  return NextResponse.json({ enrollments: rows });
}
