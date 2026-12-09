"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { href, stripLang, type Lang } from "@/lib/i18n";
import type { Dict } from "@/lib/dict";
import { Icon } from "./Icon";

export function Header({ lang, nav }: { lang: Lang; nav: Dict["nav"] }) {
  const pathname = usePathname() || "/";
  const path = stripLang(pathname);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { path: "/", label: nav.home },
    { path: "/work", label: nav.work },
    { path: "/about", label: nav.about },
    { path: "/blog", label: nav.blog },
  ];
  const isActive = (p: string) => (p === "/" ? path === "/" : path === p || path.startsWith(`${p}/`));

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={href(lang, "/")} className="group font-mono text-sm text-fg" aria-label="Oumar Bamory Bengaly">
          <span className="text-cyan">obb</span>
          <span className="text-faint">@</span>
          <span className="text-emerald">secops</span>
          <span className="text-faint">:~$</span>
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-cyan/80 animate-blink" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {links.map((l) => (
            <Link
              key={l.path}
              href={href(lang, l.path)}
              aria-current={isActive(l.path) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive(l.path) ? "bg-surface-2 text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} path={path} />
          <Link
            href={`${href(lang, "/")}#contact`}
            className="hidden rounded-lg bg-cyan px-3.5 py-2 text-sm font-semibold text-bg transition hover:bg-cyan/90 sm:inline-flex"
          >
            {nav.contact}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-muted md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? nav.close : nav.menu}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-bg px-4 pb-4 md:hidden" aria-label="Navigation mobile">
          {links.map((l) => (
            <Link
              key={l.path}
              href={href(lang, l.path)}
              aria-current={isActive(l.path) ? "page" : undefined}
              className={`block rounded-lg px-3 py-3 text-base ${isActive(l.path) ? "text-cyan" : "text-fg"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href={`${href(lang, "/")}#contact`} className="mt-2 block rounded-lg bg-cyan px-3 py-3 text-center font-semibold text-bg">
            {nav.contact}
          </Link>
        </nav>
      )}
    </header>
  );
}

function LangSwitch({ lang, path }: { lang: Lang; path: string }) {
  return (
    <div className="flex rounded-lg border border-line p-0.5 font-mono text-xs" role="group" aria-label="Langue / Language">
      {(["fr", "en"] as const).map((l) => (
        <Link
          key={l}
          href={href(l, path)}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-md px-2 py-1.5 uppercase transition-colors ${
            l === lang ? "bg-surface-2 text-cyan" : "text-faint hover:text-fg"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
