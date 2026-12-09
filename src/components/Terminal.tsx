const colors: Record<string, string> = {
  wazuh: "text-cyan",
  group: "text-muted",
  ollama: "text-emerald",
  guard: "text-amber-300",
  out: "text-cyan",
};

/** Terminal animé en CSS seul : chaque ligne apparaît à tour de rôle. */
export function Terminal({ lines }: { lines: { k: string; t: string }[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#030812]/90 shadow-[0_30px_80px_-40px_rgb(34_211_238/0.5)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]/80" />
        <span className="size-3 rounded-full bg-[#febc2e]/80" />
        <span className="size-3 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-xs text-faint">soc-triage — bash</span>
      </div>
      <div className="space-y-2 p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        <p className="text-fg">
          <span className="text-emerald">$</span> ./triage --since 10m
        </p>
        {lines.map((l, i) => (
          <p key={i} className="flex gap-2 animate-line" style={{ animationDelay: `${0.5 + i * 0.45}s` }}>
            <span className={`w-[4.5rem] shrink-0 ${colors[l.k] ?? "text-muted"}`}>[{l.k}]</span>
            <span className="text-fg/90">{l.t}</span>
          </p>
        ))}
        <p className="animate-line" style={{ animationDelay: `${0.5 + lines.length * 0.45}s` }}>
          <span className="text-emerald">$</span> <span className="inline-block h-4 w-2 translate-y-0.5 bg-cyan/80 animate-blink" />
        </p>
      </div>
    </div>
  );
}
