import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { getAdjacentMaterial, getMaterial, materials } from "@/lib/materials";
import { createMarkdownPreview, getViewerAccess } from "@/lib/access";
import LessonReader from "./lesson-reader";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return materials.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) return {};
  return {
    title: `${material.title} | NaikLevelAI`,
    description: material.description,
  };
}

export default async function MaterialPage({ params }: PageProps) {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) notFound();

  const [fullMarkdown, access] = await Promise.all([
    readFile(path.join(process.cwd(), "content", `${slug}.md`), "utf8"),
    getViewerAccess(material),
  ]);
  const markdown = access.mode === "full"
    ? fullMarkdown
    : createMarkdownPreview(fullMarkdown, material.access === "paid" ? 2 : 1);
  const adjacent = getAdjacentMaterial(slug);

  return (
    <LessonReader
      material={material}
      markdown={markdown}
      materials={materials}
      previous={adjacent.previous}
      next={adjacent.next}
      access={access}
    />
  );
}
