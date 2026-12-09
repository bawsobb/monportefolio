import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { getEntries } from "@/lib/content";
import { getDict } from "@/lib/dict";
import { alternates, formatDate, href, type Lang } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: t.blog.title, description: t.blog.description, alternates: alternates(lang, "/blog") };
}

export default async function Blog({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const posts = getEntries("blog", lang);
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{"// "}{t.nav.blog}</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{t.blog.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{t.blog.intro}</p>
      {posts.length === 0 && <p className="mt-10 text-muted">{t.blog.empty}</p>}
      <div className="mt-10 grid gap-6">
        {posts.map((p, i) => (
          <Link
            key={p.slug}
            href={href(lang, `/blog/${p.slug}`)}
            className="group grid overflow-hidden rounded-2xl border border-line bg-surface/70 transition hover:border-cyan/40 md:grid-cols-[1fr_1.2fr]"
          >
            {p.image && (
              <div className="relative aspect-[16/9] border-b border-line md:aspect-auto md:border-b-0 md:border-r">
                <Image src={p.image} alt="" fill priority={i === 0} sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
              </div>
            )}
            <div className="flex flex-col gap-3 p-6 sm:p-8">
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {p.tag && <span className="rounded-md border border-cyan/30 bg-cyan/10 px-2 py-1 text-cyan">{p.tag}</span>}
                {p.date && <span className="py-1 text-faint">{formatDate(p.date, lang, true)}</span>}
              </div>
              <h2 className="text-xl font-bold leading-snug tracking-tight group-hover:text-cyan sm:text-2xl">{p.title}</h2>
              <p className="leading-relaxed text-muted">{p.summary}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-cyan">
                {t.blog.read}
                <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
