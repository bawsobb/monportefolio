import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Tags } from "@/components/Tags";
import { Terminal } from "@/components/Terminal";
import { getEntries } from "@/lib/content";
import { getDict } from "@/lib/dict";
import { formatDate, href, type Lang } from "@/lib/i18n";
import { shop, site } from "@/lib/site";

const FEATURED = "triage_ia_wazuh";

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const h = t.home;
  const projects = getEntries("projects", lang);
  const featured = projects.find((p) => p.slug === FEATURED);
  const selected = projects.filter((p) => p.slug !== FEATURED).slice(0, 6);
  const post = getEntries("blog", lang)[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: t.role,
    url: site.baseUrl,
    image: `${site.baseUrl}${site.avatar}`,
    address: { "@type": "PostalAddress", addressLocality: "Bamako", addressCountry: "ML" },
    sameAs: [site.linkedin, site.github],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Accroche */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
        <div className="animate-rise">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald/70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald" />
              </span>
              {t.status.join(" · ")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-muted">
              <Icon name="pin" className="size-3.5" />
              {t.location}
            </span>
          </div>
          <p className="mt-6 font-mono text-sm text-muted">
            {site.name} · {t.role}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {h.titleLead}{" "}
            <span className="bg-gradient-to-r from-cyan to-emerald bg-clip-text text-transparent">{h.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{h.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={href(lang, `/work/${FEATURED}`)}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan px-5 py-3 text-sm font-semibold text-bg transition hover:bg-cyan/90"
            >
              {h.ctaFeatured}
              <Icon name="arrowRight" className="size-4" />
            </Link>
            <Link
              href={href(lang, "/work")}
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-5 py-3 text-sm text-fg transition hover:border-cyan/50"
            >
              {h.ctaWork}
            </Link>
            <a href="#contact" className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted hover:text-cyan">
              {h.ctaContact}
            </a>
          </div>
        </div>
        <div className="animate-rise [animation-delay:150ms]">
          <Terminal lines={h.terminal} />
        </div>
      </section>

      {/* Chiffres */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 1 }}>
          {h.stats.map((s) => (
            <div key={s.value} className="bg-surface p-6">
              <p className="font-mono text-3xl font-bold text-cyan">{s.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.label}</p>
            </div>
          ))}
          <div className="bg-surface p-6">
            <p className="font-mono text-3xl font-bold text-emerald">{projects.length}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{h.statsCases}</p>
          </div>
        </div>
      </section>

      {/* Projet phare */}
      {featured && (
        <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
          <SectionHeading eyebrow={h.featured.eyebrow} title={featured.title} />
          <Link
            href={href(lang, `/work/${featured.slug}`)}
            className="group grid overflow-hidden rounded-2xl border border-cyan/25 bg-surface/80 transition hover:border-cyan/50 lg:grid-cols-[1.25fr_1fr]"
          >
            <div className="relative aspect-[16/9] border-b border-line bg-[#050b16] lg:aspect-auto lg:border-b-0 lg:border-r">
              {featured.image && (
                <Image src={featured.image} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover lg:object-contain" />
              )}
            </div>
            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <p className="leading-relaxed text-muted">{featured.summary}</p>
              <ul className="space-y-2.5">
                {h.featured.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-fg/90">
                    <Icon name="shield" className="mt-0.5 size-4 shrink-0 text-emerald" />
                    {p}
                  </li>
                ))}
              </ul>
              <Tags items={featured.tech} />
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-cyan">
                {h.featured.cta}
                <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* Piliers */}
      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
        <SectionHeading eyebrow={h.pillars.eyebrow} title={h.pillars.title} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {t.pillars.map((p, i) => (
            <article
              key={p.title}
              className={`rounded-2xl border border-line bg-surface/70 p-6 transition hover:border-cyan/30 lg:col-span-2 ${
                i >= 3 ? "lg:col-span-3" : ""
              }`}
            >
              <div className="inline-flex size-10 items-center justify-center rounded-lg border border-cyan/25 bg-cyan/10 text-cyan">
                <Icon name={p.icon} />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              <div className="mt-4">
                <Tags items={p.badges} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Projets */}
      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
        <SectionHeading
          eyebrow={h.projects.eyebrow}
          title={h.projects.title}
          link={{ href: href(lang, "/work"), label: h.projects.all }}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {selected.map((p) => (
            <ProjectCard
              key={p.slug}
              card={{
                href: href(lang, `/work/${p.slug}`),
                title: p.title,
                summary: p.summary,
                image: p.image,
                year: p.date?.slice(0, 4),
                label: p.category ? t.work.categories[p.category] : undefined,
                tech: p.tech,
                cta: t.work.read,
              }}
            />
          ))}
        </div>
      </section>

      {/* Parcours */}
      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
        <SectionHeading
          eyebrow={h.career.eyebrow}
          title={h.career.title}
          link={{ href: href(lang, "/about"), label: h.career.all }}
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {t.about.experiences.map((e) => (
            <li key={e.company} className="rounded-2xl border border-line bg-surface/70 p-6">
              <p className="font-mono text-xs text-cyan">{e.period}</p>
              <p className="mt-2 font-semibold leading-snug">{e.company}</p>
              <p className="mt-1 text-sm text-muted">{e.role}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Blog + contact */}
      <section className="mx-auto grid max-w-6xl gap-5 px-4 pb-24 pt-24 sm:px-6 lg:grid-cols-2">
        {post && (
          <div>
            <SectionHeading eyebrow={h.blog.eyebrow} title={h.blog.title} link={{ href: href(lang, "/blog"), label: h.blog.all }} />
            <Link
              href={href(lang, `/blog/${post.slug}`)}
              className="group block rounded-2xl border border-line bg-surface/70 p-6 transition hover:border-cyan/40"
            >
              {post.date && <p className="font-mono text-xs text-faint">{formatDate(post.date, lang, true)}</p>}
              <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-cyan">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-cyan">
                {t.blog.read}
                <Icon name="arrowRight" className="size-4" />
              </span>
            </Link>
          </div>
        )}
        <div id="contact" className="scroll-mt-24">
          <SectionHeading eyebrow={t.nav.contact} title={h.contact.title} />
          <div className="rounded-2xl border border-cyan/25 bg-gradient-to-br from-cyan/10 via-surface to-emerald/5 p-6">
            <p className="leading-relaxed text-muted">{h.contact.text}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2.5 text-sm font-semibold text-bg hover:bg-cyan/90"
              >
                <Icon name="mail" className="size-4" />
                {h.contact.email}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm hover:border-cyan/50"
              >
                <Icon name="linkedin" className="size-4" />
                LinkedIn
              </a>
              <a
                href={shop.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm hover:border-cyan/50"
              >
                <Icon name="shop" className="size-4" />
                {h.contact.shop}
              </a>
            </div>
            <p className="mt-5 font-mono text-xs text-faint">{site.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
