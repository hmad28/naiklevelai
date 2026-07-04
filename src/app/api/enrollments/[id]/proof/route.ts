import { and, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { enrollments } from "@/db/schema";
import { requireSession } from "@/lib/auth";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxBytes = 5 * 1024 * 1024;

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireSession(request);
  if (auth.response) return auth.response;

  const { id } = await context.params;
  const formData = await request.formData();
  const file = formData.get("proof");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File bukti bayar wajib diupload." }, { status: 400 });
  }

  if (!allowedTypes.has(file.type) || file.size > maxBytes) {
    return NextResponse.json({ error: "Format harus jpg/png/webp dan maksimal 5MB." }, { status: 400 });
  }

  const db = getDb();
  const [enrollment] = await db
    .update(enrollments)
    .set({
      status: "pending_verification",
      paymentProofName: file.name,
      paymentProofUrl: `proofs/${id}/${encodeURIComponent(file.name)}`,
      rejectionReason: null,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(enrollments.id, id),
        eq(enrollments.userId, auth.session.id),
      ),
    )
    .returning();

  if (!enrollment) {
    return NextResponse.json({ error: "Enrollment tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ enrollment });
}
