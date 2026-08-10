"use server";

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getMaterial } from "@/lib/materials";
import { requestEntitlement } from "@/lib/entitlements";

export async function requestPaidAccess(formData: FormData) {
  const materialSlug = formData.get("materialSlug");
  if (typeof materialSlug !== "string") throw new Error("Materi tidak valid");

  const material = getMaterial(materialSlug);
  if (!material || material.access !== "paid") throw new Error("Materi tidak valid");

  const session = await auth();
  const email = session?.user?.email;
  if (!email) redirect(`/login?next=${encodeURIComponent(`/learn/${material.slug}`)}`);

  await requestEntitlement({
    email,
    name: session.user?.name,
    materialSlug: material.slug,
  });

  const price = material.priceLabel ?? "Rp49.000";
  const message = encodeURIComponent(
    `Halo NaikLevelAI, saya sudah membayar ebook "${material.shortTitle}" (${price}). Email Google saya: ${email}. Berikut bukti pembayarannya:`,
  );
  redirect(`https://wa.me/6285199391215?text=${message}`);
}
