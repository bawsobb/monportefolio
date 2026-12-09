import Image from "next/image";
import Link from "next/link";
import type { Entry } from "@/lib/content";
import { getHeadings } from "@/lib/content";
import type { Dict } from "@/lib/dict";
import { formatDate, type Lang } from "@/lib/i18n";
import { Icon } from "./Icon";
import { Mdx } from "./Mdx";
import { ShopCta } from "./ShopCta";
import { Tags } from "./Tags";

/** Page d'une étude de cas ou d'un article : en-tête, image, texte, sommaire, encart final. */
export function Article({
  entry,
  lang,
  t,
  back,
  label,
  children,
}: {
  entry: Entry;
  lang: Lang;
  t: Dict;
  back: { href: string; label: string };
  label?: string;
  children?: React.ReactNode;
}) {
  const headings = getHeadings(entry.content);
  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <Link href={back.href} className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-cyan">
        <Icon name="arrowLeft" className="size-4 transition-transform group-hover:-translate-x-0.5" />
        {back.label}
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {label && <span className="rounded-md border border-cyan/30 bg-cyan/10 px-2 py-1 text-cyan">{label}</span>}
          {entry.date && <span className="text-faint">{formatDate(entry.date, lang)}</span>}
        </div>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{entry.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{entry.summary}</p>
        {entry.tech.length > 0 && (
          <div className="mt-6">
            <p className="sr-only">{t.work.stack}</p>
            <Tags items={entry.tech} />
          </div>
        )}
      </header>

      {entry.image && (
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-line">
          <Image src={entry.image} alt="" fill priority sizes="(min-width: 1152px) 1104px, 100vw" className="object-cover" />
        </div>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0">
          {!entry.translated && (
            <p className="mb-8 rounded-lg border border-line bg-surface px-4 py-3 text-sm text-muted">{t.fallback}</p>
          )}
          <div className="prose prose-site max-w-3xl prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-2xl prose-li:my-1">
            <Mdx source={entry.content} />
          </div>
          <div className="max-w-3xl">
            <ShopCta product={entry.product} lang={lang} t={t.cta} />
          </div>
        </div>
        {headings.length > 2 && (
          <nav className="hidden lg:block" aria-label={t.work.toc}>
            <div className="sticky top-24 border-l border-line pl-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">{t.work.toc}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="block leading-snug text-muted hover:text-cyan">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        )}
      </div>
      {children}
    </article>
  );
}
