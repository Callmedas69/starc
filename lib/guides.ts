import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import type { Difficulty, Guide, GuideMeta } from "@/types";

const GUIDES_DIR = path.join(process.cwd(), "content", "guides");

function parseFile(slug: string) {
  const raw = fs.readFileSync(path.join(GUIDES_DIR, `${slug}.md`), "utf8");
  const { data, content } = matter(raw);
  const meta: GuideMeta = {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    published: data.published !== false,
    difficulty: (data.difficulty as Difficulty) ?? "beginner",
    category: String(data.category ?? ""),
    readTime: typeof data.readTime === "number" ? data.readTime : undefined,
  };
  return { meta, content };
}

/** Ordered list of guides defines reading sequence (mirrors onboarding journey). */
const ORDER = [
  "what-is-arc",
  "build-your-first-project",
  "erc-8004-explained",
  "erc-8183-explained",
  "x402-circle-wallet",
  "build-with-ai-tools",
];

export function getGuideSlugs(): string[] {
  return fs
    .readdirSync(GUIDES_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
}

export function getGuides(): GuideMeta[] {
  return getGuideSlugs()
    .map((slug) => parseFile(slug).meta)
    .filter((g) => g.published);
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  try {
    const { meta, content } = parseFile(slug);
    const processed = await remark().use(html).process(content);
    return { ...meta, html: processed.toString() };
  } catch {
    return null;
  }
}

/** The next guide in reading order, or null at the end. */
export function getNextGuide(slug: string): GuideMeta | null {
  const guides = getGuides();
  const i = guides.findIndex((g) => g.slug === slug);
  if (i === -1 || i === guides.length - 1) return null;
  return guides[i + 1];
}
