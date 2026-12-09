import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { getEntry, getSlugs } from "@/lib/content";
import { getDict } from "@/lib/dict";
import { alternates, href, locales, type Lang } from "@/lib/i18n";

type Params = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => getSlugs("blog").map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getEntry("blog", slug, lang);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: alternates(lang, `/blog/${slug}`),
    openGraph: { type: "article", title: p.title, description: p.summary, publishedTime: p.date, images: p.image ? [p.image] : undefined },
  };
}

export default async function Post({ params }: Params) {
  const { lang, slug } = await params;
  const t = getDict(lang);
  const p = getEntry("blog", slug, lang);
  if (!p) notFound();
  return <Article entry={p} lang={lang} t={t} back={{ href: href(lang, "/blog"), label: t.blog.back }} label={p.tag} />;
}
