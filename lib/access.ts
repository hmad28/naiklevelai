import "server-only";
import { auth } from "@/auth";
import type { MaterialMeta } from "./materials";
import type { ViewerAccess } from "./access-types";
import { findEntitlement } from "./entitlements";

export async function getViewerAccess(material: MaterialMeta): Promise<ViewerAccess> {
  if (material.access === "free") return { mode: "full", viewer: null };

  const session = await auth();
  const email = session?.user?.email;
  if (!email) return { mode: "preview", viewer: null, priceLabel: material.priceLabel };

  const viewer = {
    name: session.user?.name || email.split("@")[0],
    email,
    avatarUrl: session.user?.image ?? undefined,
  };

  try {
    const entitlement = await findEntitlement(email, material.slug);
    const mode = entitlement?.status === "approved"
      ? "full"
      : entitlement?.status === "pending"
        ? "pending"
        : entitlement?.status === "rejected"
          ? "rejected"
          : "payment";
    return { mode, viewer, priceLabel: material.priceLabel };
  } catch (error) {
    console.error("Gagal membaca entitlement:", error);
    return { mode: "payment", viewer, priceLabel: material.priceLabel };
  }
}

export function createMarkdownPreview(markdown: string, sectionCount: number) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const sectionStarts = lines.reduce<number[]>((indexes, line, index) => {
    if (/^##\s+/.test(line)) indexes.push(index);
    return indexes;
  }, []);
  const cutoff = sectionStarts[sectionCount];
  return typeof cutoff === "number" ? lines.slice(0, cutoff).join("\n").trimEnd() : markdown;
}
