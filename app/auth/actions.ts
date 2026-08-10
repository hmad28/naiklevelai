"use server";

import { signIn, signOut as authSignOut } from "@/auth";

function safeReturnPath(value: FormDataEntryValue | null) {
  const path = typeof value === "string" ? value : "/learn";
  return path.startsWith("/") && !path.startsWith("//") ? path : "/learn";
}

export async function signInWithGoogle(formData: FormData) {
  const returnTo = safeReturnPath(formData.get("returnTo"));
  await signIn("google", { redirectTo: returnTo });
}

export async function signOut(formData: FormData) {
  const returnTo = safeReturnPath(formData.get("returnTo"));
  await authSignOut({ redirectTo: returnTo });
}
