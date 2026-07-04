import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { materials, progress } from "@/db/schema";
import { requireSession } from "@/lib/auth";

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireSession(request);
  if (auth.response) return auth.response;

  const { id } = await context.params;
  const db = getDb();
  const [material] = await db.select({ id: materials.id }).from(materials).where(eq(materials.id, id)).limit(1);

  if (!material) {
    return NextResponse.json({ error: "Materi tidak ditemukan." }, { status: 404 });
  }

  const [row] = await db
    .insert(progress)
    .values({
      userId: auth.session.id,
      materialId: id,
      completedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: [progress.userId, progress.materialId],
      set: { completedAt: new Date() },
    })
    .returning();

  return NextResponse.json({ progress: row });
}
