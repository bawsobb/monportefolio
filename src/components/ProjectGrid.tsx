"use client";

import { useState } from "react";
import { ProjectCard, type CardData } from "./ProjectCard";

type Item = CardData & { category?: string };

export function ProjectGrid({ items, filters }: { items: Item[]; filters: { id: string; label: string }[] }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? items : items.filter((i) => i.category === active);
  const count = (id: string) => (id === "all" ? items.length : items.filter((i) => i.category === id).length);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrer">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setActive(f.id)}
            aria-pressed={active === f.id}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
              active === f.id ? "border-cyan/60 bg-cyan/10 text-cyan" : "border-line text-muted hover:text-fg"
            }`}
          >
            {f.label} <span className="ml-1 font-mono text-xs opacity-70">{count(f.id)}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item, i) => (
          <ProjectCard key={item.href} card={item} priority={i < 3} />
        ))}
      </div>
    </>
  );
}
