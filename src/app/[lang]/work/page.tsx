import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";
import { getEntries } from "@/lib/content";
import { getDict } from "@/lib/dict";
import { alternates, href, type Lang } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: t.work.title, description: t.work.description, alternates: alternates(lang, "/work") };
}

export default async function Work({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const items = getEntries("projects", lang).map((p) => ({
    href: href(lang, `/work/${p.slug}`),
    title: p.title,
    summary: p.summary,
    image: p.image,
    year: p.date?.slice(0, 4),
    label: p.category ? t.work.categories[p.category] : undefined,
    category: p.category,
    tech: p.tech,
    cta: t.work.read,
  }));
  const filters = [
    { id: "all", label: t.work.all },
    ...(Object.entries(t.work.categories) as [string, string][]).map(([id, label]) => ({ id, label })),
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{"// "}{t.nav.work}</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{t.work.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{t.work.intro}</p>
      <div className="mt-10">
        <ProjectGrid items={items} filters={filters} />
      </div>
    </section>
  );
}
