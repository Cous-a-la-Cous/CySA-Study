import { useMemo, useState } from "react";
import { ALL_GLOSSARY } from "../data/glossary";
import { DOMAINS } from "../data/domains";
import type { TermCategory } from "../data/glossary";

const TABS: { id: TermCategory; label: string }[] = [
  { id: "term", label: "Terms" },
  { id: "abbr", label: "Abbreviations" },
  { id: "software", label: "Software" },
];

const TAB_HINT: Record<TermCategory, string> = {
  term: "Concepts, frameworks, and techniques on the blueprint.",
  abbr: "Every acronym you need to recognize on sight.",
  software: "Tools and platforms named in the objectives — know what each one does.",
};

export default function Glossary({ onExit }: { onExit: () => void }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TermCategory>("term");

  const tabTerms = useMemo(() => ALL_GLOSSARY.filter((t) => t.category === tab), [tab]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tabTerms
      .filter((t) => {
        if (!q) return true;
        return (
          t.term.toLowerCase().includes(q) ||
          (t.name ?? "").toLowerCase().includes(q) ||
          t.def.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [query, tabTerms]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16">
      {/* header */}
      <div className="mb-4 flex items-center justify-between">
        <button onClick={onExit} className="rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          ← Exit
        </button>
        <span className="font-mono text-xs text-muted-foreground">{results.length} / {tabTerms.length}</span>
      </div>

      <h2 className="mb-1 text-xl font-bold">Term index</h2>
      <p className="mb-4 text-sm text-muted-foreground">{TAB_HINT[tab]}</p>

      {/* sticky tabs + search */}
      <div className="sticky top-0 z-10 -mx-4 border-b border-border bg-background/95 px-4 pb-3 pt-2 backdrop-blur">
        <div className="mb-2 grid grid-cols-3 gap-1 rounded-lg border border-border bg-card p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setQuery(""); }}
              className={`rounded-md px-2 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                tab === t.id ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
              <span className="ml-1 font-mono text-[10px] opacity-70">
                {ALL_GLOSSARY.filter((x) => x.category === t.id).length}
              </span>
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${TABS.find((t) => t.id === tab)!.label.toLowerCase()}…`}
          className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground/50 focus:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring"
        />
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
