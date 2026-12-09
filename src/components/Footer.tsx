import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import type { Dict } from "@/lib/dict";
import { shop, site } from "@/lib/site";
import { Icon } from "./Icon";

export function Footer({ lang, t }: { lang: Lang; t: Dict }) {
  const socials = [
    { name: "Email", icon: "mail", url: `mailto:${site.email}` },
    { name: "LinkedIn", icon: "linkedin", url: site.linkedin },
    { name: "GitHub", icon: "github", url: site.github },
    { name: t.footer.shop, icon: "shop", url: shop.url },
  ];
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-muted">
            {t.role} · {t.location}
          </p>
          <p className="mt-3 text-xs text-faint">
            © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted" aria-label="Pied de page">
            <Link href={href(lang, "/work")} className="hover:text-fg">{t.nav.work}</Link>
            <Link href={href(lang, "/about")} className="hover:text-fg">{t.nav.about}</Link>
            <Link href={href(lang, "/blog")} className="hover:text-fg">{t.nav.blog}</Link>
          </nav>
          <div className="flex gap-2">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                aria-label={s.name}
                title={s.name}
                {...(s.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-muted transition hover:border-cyan/50 hover:text-cyan"
              >
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
