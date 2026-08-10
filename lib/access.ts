import "server-only";
import type { MaterialMeta } from "./materials";
import type { ViewerAccess } from "./access-types";

export async function getViewerAccess(material: MaterialMeta): Promise<ViewerAccess> {
  return {
    mode: material.access === "paid" ? "payment" : "full",
    priceLabel: material.priceLabel,
  };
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
