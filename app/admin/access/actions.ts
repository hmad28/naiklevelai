"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function adminEmails() {
  return new Set((process.env.ADMIN_EMAILS ?? "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean));
}

export async function reviewPayment(formData: FormData) {
  const id = formData.get("id");
  const decision = formData.get("decision");
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid request id");
  if (decision !== "approved" && decision !== "rejected") throw new Error("Invalid review decision");

  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();
  if (!supabase || !admin) throw new Error("Supabase belum dikonfigurasi");

  const { data: { user } } = await supabase.auth.getUser();
  const email = user?.email?.toLowerCase();
  if (!email || !adminEmails().has(email)) throw new Error("Unauthorized");

  const { error } = await admin.from("material_access").update({
    status: decision,
    reviewed_at: new Date().toISOString(),
    reviewer_email: email,
  }).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/access");
  revalidatePath("/learn/build-your-ai-stack");
}
