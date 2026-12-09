import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Tags } from "@/components/Tags";
import { getDict } from "@/lib/dict";
import { alternates, type Lang } from "@/lib/i18n";
import { credly, site } from "@/lib/site";
import { formatDate } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: t.about.title, description: t.about.description, alternates: alternates(lang, "/about") };
}

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const t = getDict(lang);
  const a = t.about;
  const sections = [
    { id: "intro", label: a.sections.intro },
    { id: "experience", label: a.sections.experience },
    { id: "education", label: a.sections.education },
    { id: "skills", label: a.sections.skills },
  ];
  const facts = [
    { icon: "pin", label: a.facts.location, value: t.location },
    { icon: "globe", label: a.facts.languages, value: a.facts.languagesValue },
    { icon: "laptop", label: a.facts.work, value: a.facts.workValue },
  ];

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[280px_1fr] lg:py-20">
      {/* Colonne fixe */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="flex items-center gap-4 lg:flex-col lg:items-start">
          <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-line-strong lg:size-36">
            <Image src={site.avatar} alt={site.name} fill sizes="144px" className="object-cover" priority />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{site.name}</h1>
            <p className="mt-1 text-sm text-muted">{t.role}</p>
          </div>
        </div>
        <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
          {facts.map((f) => (
            <div key={f.label} className="flex gap-3">
              <Icon name={f.icon} className="mt-0.5 size-4 shrink-0 text-cyan" />
              <div>
                <dt className="text-faint">{f.label}</dt>
                <dd className="text-fg/90">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan px-3.5 py-2 text-sm font-semibold text-bg hover:bg-cyan/90"
          >
            <Icon name="mail" className="size-4" />
            Email
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-3.5 py-2 text-sm hover:border-cyan/50"
          >
            <Icon name="linkedin" className="size-4" />
            LinkedIn
          </a>
        </div>
        <nav className="mt-8 hidden border-t border-line pt-6 lg:block" aria-label={a.title}>
          <ul className="space-y-2 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-muted hover:text-cyan">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Contenu */}
      <div className="min-w-0 space-y-16">
        <section id="intro" className="scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{"// "}{a.sections.intro}</p>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-fg/90">
            {a.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{a.sections.experience}</h2>
          <ol className="mt-8 space-y-10 border-l border-line pl-6 sm:pl-8">
            {a.experiences.map((e) => (
              <li key={e.company} className="relative">
                <span className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-cyan bg-bg sm:-left-[39px]" />
                <p className="font-mono text-xs text-cyan">{e.period}</p>
                <h3 className="mt-1.5 text-xl font-semibold leading-snug">{e.company}</h3>
                <p className="mt-1 text-muted">{e.role}</p>
                {"lead" in e && e.lead && <p className="mt-3 leading-relaxed text-fg/90">{e.lead}</p>}
                {e.items.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {e.items.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-fg/85">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section id="education" className="scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{a.sections.education}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {a.education.map((s) => (
              <div key={s.text} className="rounded-2xl border border-line bg-surface/70 p-5">
                <p className="font-mono text-xs text-cyan">{s.name}</p>
                <p className="mt-2 font-medium leading-snug">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
            <h3 className="text-lg font-semibold">{a.badges.title}</h3>
            <a href={credly.profile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-cyan">
              {a.badges.profile}
              <Icon name="arrowUpRight" className="size-4" />
            </a>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {credly.badges.map((b) => (
              <li key={b.url}>
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-surface/70 p-4 transition hover:border-cyan/40"
                >
                  <Image src={b.image} alt="" width={72} height={72} className="size-[72px] shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-mono text-xs text-cyan">Cisco · {formatDate(b.date, lang)}</span>
                    <span className="mt-1 block font-medium leading-snug">{b.name}</span>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-muted group-hover:text-cyan">
                      {a.badges.verify}
                      <Icon name="arrowUpRight" className="size-3.5" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{a.sections.skills}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.pillars.map((p) => (
              <div key={p.title} className="rounded-2xl border border-line bg-surface/70 p-5">
                <div className="flex items-center gap-3">
                  <Icon name={p.icon} className="size-5 text-cyan" />
                  <h3 className="font-semibold">{p.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                <div className="mt-4">
                  <Tags items={p.badges} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
