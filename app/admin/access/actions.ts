"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { reviewEntitlement } from "@/lib/entitlements";
import { sendAccessApprovedEmail } from "@/lib/email";

function adminEmails() {
  return new Set((process.env.ADMIN_EMAILS ?? "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean));
}

export async function reviewPayment(formData: FormData) {
  const id = formData.get("id");
  const decision = formData.get("decision");
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid request id");
  if (decision !== "approved" && decision !== "rejected") throw new Error("Invalid review decision");

  const session = await auth();
  const reviewerEmail = session?.user?.email?.toLowerCase();
  if (!reviewerEmail || !adminEmails().has(reviewerEmail)) throw new Error("Unauthorized");

  const entitlement = await reviewEntitlement({ id, decision, reviewerEmail });
  if (!entitlement) throw new Error("Permintaan akses tidak ditemukan");

  if (decision === "approved") {
    await sendAccessApprovedEmail({ email: entitlement.user_email, name: entitlement.user_name });
  }

  revalidatePath("/admin/access");
  revalidatePath(`/learn/${entitlement.material_slug}`);
}
