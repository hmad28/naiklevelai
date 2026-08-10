import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const PAID_SLUG = "build-your-ai-stack";
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["application/pdf", "pdf"],
]);

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();
  if (!supabase || !admin) return NextResponse.json({ error: "Payment service belum dikonfigurasi." }, { status: 503 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) return NextResponse.json({ error: "Silakan login ulang." }, { status: 401 });

  const formData = await request.formData();
  const materialSlug = formData.get("materialSlug");
  const proof = formData.get("proof");
  if (materialSlug !== PAID_SLUG) return NextResponse.json({ error: "Materi tidak valid." }, { status: 400 });
  if (!(proof instanceof File)) return NextResponse.json({ error: "Pilih bukti pembayaran." }, { status: 400 });
  if (!ALLOWED_TYPES.has(proof.type)) return NextResponse.json({ error: "Gunakan JPG, PNG, WEBP, atau PDF." }, { status: 415 });
  if (proof.size > MAX_FILE_SIZE) return NextResponse.json({ error: "Ukuran file maksimal 5 MB." }, { status: 413 });

  const extension = ALLOWED_TYPES.get(proof.type);
  const proofPath = `${user.id}/${crypto.randomUUID()}.${extension}`;
  const { data: previous } = await admin
    .from("material_access")
    .select("proof_path")
    .eq("user_id", user.id)
    .eq("material_slug", PAID_SLUG)
    .maybeSingle();

  const { error: uploadError } = await admin.storage.from("payment-proofs").upload(proofPath, proof, {
    contentType: proof.type,
    upsert: false,
  });
  if (uploadError) return NextResponse.json({ error: "Upload gagal. Coba lagi." }, { status: 500 });

  const { error: saveError } = await admin.from("material_access").upsert({
    user_id: user.id,
    user_email: user.email,
    user_name: String(user.user_metadata?.full_name ?? user.user_metadata?.name ?? ""),
    material_slug: PAID_SLUG,
    status: "pending",
    proof_path: proofPath,
    submitted_at: new Date().toISOString(),
    reviewed_at: null,
    reviewer_email: null,
  }, { onConflict: "user_id,material_slug" });

  if (saveError) {
    await admin.storage.from("payment-proofs").remove([proofPath]);
    return NextResponse.json({ error: "Status pembayaran gagal disimpan." }, { status: 500 });
  }

  if (previous?.proof_path && previous.proof_path !== proofPath) {
    await admin.storage.from("payment-proofs").remove([previous.proof_path]);
  }

  return NextResponse.json({ ok: true });
}
