export const locales = ["fr", "en"] as const;
export type Lang = (typeof locales)[number];

export function isLang(value: string): value is Lang {
  return (locales as readonly string[]).includes(value);
}

/** Le français est servi sans préfixe (/work), l'anglais sous /en (/en/work). */
export function href(lang: Lang, path: string): string {
  const clean = path === "/" ? "" : path;
  return lang === "fr" ? clean || "/" : `/en${clean}`;
}

/** Retire le préfixe de langue d'un chemin public. */
export function stripLang(pathname: string): string {
  // Le français est réécrit en interne vers /fr/... : selon le rendu, le chemin
  // reçu peut porter ce préfixe. On retire donc /en comme /fr.
  for (const l of locales) {
    if (pathname === `/${l}`) return "/";
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname || "/";
}

export function formatDate(date: string, lang: Lang, withDay = false): string {
  const d = new Date(`${date}T00:00:00Z`);
  return d.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: withDay ? "numeric" : undefined,
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function alternates(lang: Lang, path: string) {
  return {
    canonical: href(lang, path),
    languages: { fr: href("fr", path), en: href("en", path), "x-default": href("fr", path) },
  };
}
