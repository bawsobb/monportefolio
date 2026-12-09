import type { Lang } from "@/lib/i18n";
import type { Dict } from "@/lib/dict";
import { shop, site, type ShopProduct } from "@/lib/site";
import { Icon } from "./Icon";

/** Encart de fin d'article : produit de la boutique s'il y en a un, sinon contact. */
export function ShopCta({ product, lang, t }: { product?: string; lang: Lang; t: Dict["cta"] }) {
  const item = product && product in shop.products ? shop.products[product as ShopProduct] : undefined;
  const copy = item?.[lang];
  const primary = item
    ? { href: item.url, label: copy!.cta, icon: "arrowUpRight", external: true }
    : { href: `mailto:${site.email}`, label: t.contact, icon: "mail", external: false };
  const secondary = item
    ? { href: `mailto:${site.email}`, label: t.question, icon: "mail", external: false }
    : { href: shop.url, label: t.shop, icon: "shop", external: true };

  return (
    <aside className="relative mt-14 overflow-hidden rounded-2xl border border-cyan/25 bg-gradient-to-br from-cyan/10 via-surface to-emerald/5 p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald">{item ? t.product : t.eyebrow}</p>
      <p className="mt-2 text-xl font-bold tracking-tight">{copy ? copy.title : t.title}</p>
      <p className="mt-2 max-w-2xl text-muted">{copy ? copy.text : t.text}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {[primary, secondary].map((b, i) => (
          <a
            key={b.href}
            href={b.href}
            {...(b.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={
              i === 0
                ? "inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2.5 text-sm font-semibold text-bg hover:bg-cyan/90"
                : "inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm text-fg hover:border-cyan/50"
            }
          >
            <Icon name={b.icon} className="size-4" />
            {b.label}
          </a>
        ))}
      </div>
    </aside>
  );
}
