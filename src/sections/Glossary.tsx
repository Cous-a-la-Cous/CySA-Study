import { useMemo, useState } from "react";
import { ALL_GLOSSARY } from "../data/glossary";
import { DOMAINS } from "../data/domains";

export default function Glossary({ onExit }: { onExit: () => void }) {
  const [query, setQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState<number | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_GLOSSARY.filter((t) => {
      if (domainFilter !== null && t.domain !== domainFilter) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        (t.name ?? "").toLowerCase().includes(q) ||
        t.def.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, domainFilter]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16">
      {/* header */}
      <div className="mb-4 flex items-center justify-between">
        <button onClick={onExit} className="rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          ← Exit
        </button>
        <span className="font-mono text-xs text-muted-foreground">{results.length} / {ALL_GLOSSARY.length} terms</span>
      </div>

      <h2 className="mb-1 text-xl font-bold">Term index</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Every acronym and key term on the blueprint. Search by abbreviation, full name, or concept.
      </p>

      {/* sticky search + filters */}
      <div className="sticky top-0 z-10 -mx-4 border-b border-border bg-background/95 px-4 pb-3 pt-2 backdrop-blur">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search — try “CVSS”, “sandbox”, “beaconing”…"
          className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground/50 focus:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          <FilterChip active={domainFilter === null} onClick={() => setDomainFilter(null)} label="All" />
          {DOMAINS.map((d) => (
            <FilterChip
              key={d.id}
              active={domainFilter === d.id}
              onClick={() => setDomainFilter(domainFilter === d.id ? null : d.id)}
              label={d.code}
              color={d.color}
            />
          ))}
        </div>
      </div>

      {/* results */}
      <div className="mt-4 flex flex-col gap-2">
        {results.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No matches for “{query}”. Try a shorter or different term.
          </p>
        )}
        {results.map((t) => {
          const d = DOMAINS.find((x) => x.id === t.domain)!;
          return (
            <div key={t.term} className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-mono text-sm font-bold text-foreground">{t.term}</span>
                {t.name && <span className="text-xs text-muted-foreground">{t.name}</span>}
                <span
                  className="ml-auto rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                  style={{ backgroundColor: `${d.color}1f`, color: d.color }}
                >
                  {d.code}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.def}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, label, color }: { active: boolean; onClick: () => void; label: string; color?: string }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        active ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:border-primary/40"
      }`}
      style={active && color ? { borderColor: color, color, backgroundColor: `${color}1f` } : undefined}
    >
      {label}
    </button>
  );
}
