import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Lang } from "./i18n";

export type Kind = "projects" | "blog";
export type Category = "secops" | "network" | "systems" | "dev";

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  date?: string;
  image?: string;
  tech: string[];
  category?: Category;
  order?: number;
  product?: string;
  tag?: string;
  content: string;
  /** false quand la page anglaise retombe sur le texte français. */
  translated: boolean;
};

const root = path.join(process.cwd(), "content");

function read(file: string) {
  return matter(fs.readFileSync(file, "utf8"));
}

function load(kind: Kind, slug: string, lang: Lang): Entry | null {
  const base = path.join(root, kind, `${slug}.mdx`);
  if (!fs.existsSync(base)) return null;
  const fr = read(base);
  let data = fr.data as Record<string, unknown>;
  let content = fr.content;
  let translated = lang === "fr";

  if (lang === "en") {
    const enFile = path.join(root, kind, `${slug}.en.mdx`);
    if (fs.existsSync(enFile)) {
      const en = read(enFile);
      data = { ...data, ...en.data };
      content = en.content;
      translated = true;
    } else {
      data = { ...data, title: data.titleEn ?? data.title, summary: data.summaryEn ?? data.summary };
    }
  }

  return {
    slug,
    title: String(data.title ?? slug),
    summary: String(data.summary ?? ""),
    date: data.publishedAt ? String(data.publishedAt) : undefined,
    image: (data.image as string) || undefined,
    tech: (data.tech as string[]) || [],
    category: data.category as Category | undefined,
    order: typeof data.order === "number" ? data.order : undefined,
    product: (data.product as string) || undefined,
    tag: (data.tag as string) || undefined,
    content,
    translated,
  };
}

export function getSlugs(kind: Kind): string[] {
  return fs
    .readdirSync(path.join(root, kind))
    .filter((f) => f.endsWith(".mdx") && !f.endsWith(".en.mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

/** Tri : d'abord les entrées numérotées (order), puis les plus récentes. */
export function getEntries(kind: Kind, lang: Lang): Entry[] {
  return getSlugs(kind)
    .map((slug) => load(kind, slug, lang))
    .filter((e): e is Entry => e !== null)
    .sort((a, b) => {
      const oa = a.order ?? Infinity;
      const ob = b.order ?? Infinity;
      if (oa !== ob) return oa - ob;
      return (b.date ?? "").localeCompare(a.date ?? "");
    });
}

export function getEntry(kind: Kind, slug: string, lang: Lang): Entry | null {
  return load(kind, slug, lang);
}

/** Titres de niveau 2 d'un texte MDX, pour le sommaire. */
export function getHeadings(content: string) {
  const out: { id: string; text: string }[] = [];
  let inCode = false;
  for (const line of content.split("\n")) {
    if (line.trim().startsWith("```")) inCode = !inCode;
    if (inCode) continue;
    const m = /^##\s+(.+?)\s*$/.exec(line);
    if (m) {
      const text = cleanHeading(m[1]);
      out.push({ id: slugify(text), text });
    }
  }
  return out;
}

export function cleanHeading(text: string): string {
  return text
    .replace(/[\p{Extended_Pictographic}️‍]/gu, "")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
