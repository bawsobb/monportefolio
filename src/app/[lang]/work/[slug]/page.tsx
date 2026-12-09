import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { ProjectCard } from "@/components/ProjectCard";
import { getEntries, getEntry, getSlugs } from "@/lib/content";
import { getDict } from "@/lib/dict";
import { alternates, href, locales, type Lang } from "@/lib/i18n";

type Params = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => getSlugs("projects").map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getEntry("projects", slug, lang);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: alternates(lang, `/work/${slug}`),
    openGraph: { type: "article", title: p.title, description: p.summary, images: p.image ? [p.image] : undefined },
  };
}

export default async function Project({ params }: Params) {
  const { lang, slug } = await params;
  const t = getDict(lang);
  const p = getEntry("projects", slug, lang);
  if (!p) notFound();
  const others = getEntries("projects", lang)
    .filter((o) => o.slug !== slug)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 3);

  return (
    <Article
      entry={p}
      lang={lang}
      t={t}
      back={{ href: href(lang, "/work"), label: t.work.back }}
      label={p.category ? t.work.categories[p.category] : undefined}
    >
      <section className="mt-20 border-t border-line pt-12">
        <h2 className="text-2xl font-bold tracking-tight">{t.work.more}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <ProjectCard
              key={o.slug}
              card={{
                href: href(lang, `/work/${o.slug}`),
                title: o.title,
                summary: o.summary,
                image: o.image,
                year: o.date?.slice(0, 4),
                label: o.category ? t.work.categories[o.category] : undefined,
                tech: o.tech,
                cta: t.work.read,
              }}
            />
          ))}
        </div>
      </section>
    </Article>
  );
}
