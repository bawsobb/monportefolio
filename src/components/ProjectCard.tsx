import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { Tags } from "./Tags";

export type CardData = {
  href: string;
  title: string;
  summary: string;
  image?: string;
  year?: string;
  label?: string;
  tech: string[];
  cta: string;
};

export function ProjectCard({ card, priority = false }: { card: CardData; priority?: boolean }) {
  return (
    <Link
      href={card.href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/70 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_20px_60px_-30px_rgb(34_211_238/0.45)]"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg">
        {card.image && (
          <Image
            src={card.image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute left-3 top-3 flex gap-1.5">
          {card.label && (
            <span className="rounded-md bg-bg/85 px-2 py-1 font-mono text-[11px] text-cyan backdrop-blur">{card.label}</span>
          )}
          {card.year && (
            <span className="rounded-md bg-bg/85 px-2 py-1 font-mono text-[11px] text-muted backdrop-blur">{card.year}</span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold leading-snug tracking-tight text-fg group-hover:text-cyan">{card.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{card.summary}</p>
        <div className="mt-auto flex flex-col gap-4 pt-2">
          <Tags items={card.tech} max={4} />
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan">
            {card.cta}
            <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
