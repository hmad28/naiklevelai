import "server-only";
import type { MaterialMeta } from "./materials";
import type { ViewerAccess } from "./access-types";
import { isSupabaseConfigured } from "./supabase/config";
import { createSupabaseServerClient } from "./supabase/server";

export async function getViewerAccess(material: MaterialMeta): Promise<ViewerAccess> {
  const authConfigured = isSupabaseConfigured();
  if (!authConfigured) return { mode: "preview", authConfigured, viewer: null, priceLabel: material.priceLabel };

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { mode: "preview", authConfigured, viewer: null, priceLabel: material.priceLabel };

  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) return { mode: "preview", authConfigured, viewer: null, priceLabel: material.priceLabel };

  const viewer = {
    name: String(user.user_metadata?.full_name ?? user.user_metadata?.name ?? user.email.split("@")[0]),
    email: user.email,
    avatarUrl: typeof user.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : undefined,
  };

  if (material.access === "login") return { mode: "full", authConfigured, viewer };

  const { data } = await supabase
    .from("material_access")
    .select("status")
    .eq("user_id", user.id)
    .eq("material_slug", material.slug)
    .maybeSingle();

  const status = data?.status;
  const mode = status === "approved" ? "full" : status === "pending" ? "pending" : status === "rejected" ? "rejected" : "payment";
  return { mode, authConfigured, viewer, priceLabel: material.priceLabel };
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
