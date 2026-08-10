"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function safeReturnPath(value: FormDataEntryValue | null) {
  const path = typeof value === "string" ? value : "/learn";
  return path.startsWith("/") && !path.startsWith("//") ? path : "/learn";
}

export async function signInWithGoogle(formData: FormData) {
  const returnTo = safeReturnPath(formData.get("returnTo"));
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect(`/login?next=${encodeURIComponent(returnTo)}&error=setup`);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent(returnTo)}` },
  });

  if (error || !data.url) redirect(`/login?next=${encodeURIComponent(returnTo)}&error=oauth`);
  redirect(data.url);
}

export async function signOut(formData: FormData) {
  const returnTo = safeReturnPath(formData.get("returnTo"));
  const supabase = await createSupabaseServerClient();
  if (supabase) await supabase.auth.signOut();
  redirect(returnTo);
}
