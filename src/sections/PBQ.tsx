import { useMemo, useState } from "react";
import { ALL_PBQS } from "../data/pbqs";
import { DOMAINS } from "../data/domains";
import { shuffle } from "../data";
import type { PBQ, PBQMatching, PBQMultiSelect, PBQOrdering } from "../data/types";

const KIND_LABEL: Record<PBQ["kind"], string> = {
  ordering: "SEQUENCE",
  matching: "MATCH",
  multiselect: "ANALYZE",
};

const chipBase =
  "w-full rounded-lg border px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function domainOf(id: number) {
  return DOMAINS.find((d) => d.id === id)!;
}

/* ---------- Ordering ---------- */
function OrderingCard({ pbq, onCheck }: { pbq: PBQOrdering; onCheck: (ok: boolean) => void }) {
  const bank = useMemo(() => shuffle(pbq.items), [pbq.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [available, setAvailable] = useState<string[]>(bank);
  const [placed, setPlaced] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const correct = checked && placed.every((item, i) => item === pbq.items[i]);

  const place = (item: string) => {
    if (checked) return;
    setAvailable((a) => a.filter((x) => x !== item));
    setPlaced((p) => [...p, item]);
  };
  const unplace = (item: string) => {
    if (checked) return;
    setPlaced((p) => p.filter((x) => x !== item));
    setAvailable((a) => [...a, item]);
  };

  return (
    <div>
      {/* placed sequence */}
      <div className="mb-4">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Your sequence — tap items below to add, tap here to remove
        </p>
        <div className="flex min-h-[52px] flex-col gap-2 rounded-xl border border-dashed border-border bg-background/50 p-2">
          {placed.length === 0 && (
            <p className="py-2 text-center text-xs text-muted-foreground/60">Nothing placed yet</p>
          )}
          {placed.map((item, i) => {
            const okHere = checked && item === pbq.items[i];
            return (
              <button
                key={item}
                onClick={() => unplace(item)}
                className={`${chipBase} flex items-center gap-3 ${
                  checked
                    ? okHere
                      ? "border-green-400/50 bg-green-400/10"
                      : "border-red-400/50 bg-red-400/10"
                    : "border-primary/40 bg-primary/10 hover:bg-primary/15"
                }`}
              >
                <span className="font-mono text-xs font-bold text-primary">{i + 1}.</span>
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>
      {/* pool */}
      {!checked && (
        <div className="mb-4 flex flex-col gap-2">
          {available.map((item) => (
            <button key={item} onClick={() => place(item)} className={`${chipBase} border-border bg-card hover:border-primary/40 hover:bg-primary/5`}>
              {item}
            </button>
          ))}
        </div>
      )}
      {checked && !correct && (
        <div className="mb-4 rounded-lg border border-border bg-secondary/40 p-3">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Correct order</p>
          <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-muted-foreground">
            {pbq.items.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </div>
      )}
      {!checked ? (
        <button
          disabled={placed.length !== pbq.items.length}
          onClick={() => { setChecked(true); onCheck(placed.every((item, i) => item === pbq.items[i])); }}
          className="w-full rounded-lg bg-primary py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-30"
        >
          Check answer
        </button>
      ) : (
        <Verdict ok={correct} />
      )}
    </div>
  );
}

/* ---------- Matching ---------- */
function MatchingCard({ pbq, onCheck }: { pbq: PBQMatching; onCheck: (ok: boolean) => void }) {
  const lefts = useMemo(() => shuffle(pbq.pairs.map((p) => p.left)), [pbq.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const rights = useMemo(() => shuffle(pbq.pairs.map((p) => p.right)), [pbq.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [sel, setSel] = useState<string | null>(null);
  const [map, setMap] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const correct = checked && pbq.pairs.every((p) => map[p.left] === p.right);

  const tapLeft = (l: string) => { if (!checked) setSel((s) => (s === l ? null : l)); };
  const tapRight = (r: string) => {
    if (checked || !sel) return;
    setMap((m) => {
      const next = { ...m };
      for (const k of Object.keys(next)) if (next[k] === r) delete next[k]; // a right can only be used once
      next[sel] = r;
      return next;
    });
    setSel(null);
  };
  const unpair = (l: string) => {
    if (checked) return;
    setMap((m) => { const n = { ...m }; delete n[l]; return n; });
  };
  const usedRights = new Set(Object.values(map));

  return (
    <div>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        Tap an item on the left, then its match on the right
      </p>
      <div className="mb-4 grid grid-cols-1 gap-2 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          {lefts.map((l) => {
            const paired = map[l];
            const okHere = checked && paired === pbq.pairs.find((p) => p.left === l)!.right;
            return (
              <div key={l}>
                <button
                  onClick={() => (paired ? unpair(l) : tapLeft(l))}
                  className={`${chipBase} ${
                    checked
                      ? okHere ? "border-green-400/50 bg-green-400/10" : "border-red-400/50 bg-red-400/10"
                      : sel === l
                        ? "border-primary bg-primary/15"
                        : paired
                          ? "border-primary/40 bg-primary/10"
                          : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <span className="font-medium">{l}</span>
                  {paired && <span className="mt-1 block text-xs text-muted-foreground">→ {paired}</span>}
                  {paired && !checked && <span className="mt-0.5 block font-mono text-[10px] text-primary/70">tap to unpair</span>}
                </button>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-2">
          {rights.map((r) => (
            <button
              key={r}
              onClick={() => tapRight(r)}
              disabled={checked || !sel || usedRights.has(r)}
              className={`${chipBase} ${
                usedRights.has(r)
                  ? "border-border bg-secondary/30 text-muted-foreground/50"
                  : sel
                    ? "border-primary/40 bg-card hover:bg-primary/10"
                    : "border-border bg-card opacity-60"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      {checked && !correct && (
        <div className="mb-4 rounded-lg border border-border bg-secondary/40 p-3">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Correct pairs</p>
          <ul className="space-y-1 text-xs leading-relaxed text-muted-foreground">
            {pbq.pairs.map((p) => <li key={p.left}><span className="text-foreground">{p.left}</span> → {p.right}</li>)}
          </ul>
        </div>
      )}
      {!checked ? (
        <button
          disabled={Object.keys(map).length !== pbq.pairs.length}
          onClick={() => { setChecked(true); onCheck(pbq.pairs.every((p) => map[p.left] === p.right)); }}
          className="w-full rounded-lg bg-primary py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-30"
        >
          Check answer
        </button>
      ) : (
        <Verdict ok={correct} />
      )}
    </div>
  );
}

/* ---------- Multi-select ---------- */
function MultiCard({ pbq, onCheck }: { pbq: PBQMultiSelect; onCheck: (ok: boolean) => void }) {
  const [sel, setSel] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const want = new Set(pbq.answers);
  const correct = checked && sel.size === want.size && [...sel].every((i) => want.has(i));

  const toggle = (i: number) => {
    if (checked) return;
    setSel((s) => { const n = new Set(s); if (n.has(i)) { n.delete(i); } else { n.add(i); } return n; });
  };

  return (
    <div>
      {pbq.scenario && (
        <pre className="mb-4 overflow-x-auto rounded-xl border border-border bg-background p-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
          {pbq.scenario}
        </pre>
      )}
      <div className="mb-4 flex flex-col gap-2">
        {pbq.options.map((opt, i) => {
          const isSel = sel.has(i);
          const isRight = want.has(i);
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              className={`${chipBase} flex items-start gap-3 ${
                checked
                  ? isRight
                    ? "border-green-400/50 bg-green-400/10"
                    : isSel
                      ? "border-red-400/50 bg-red-400/10"
                      : "border-border bg-card opacity-60"
                  : isSel
                    ? "border-primary bg-primary/15"
                    : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border font-mono text-[10px] ${
                isSel ? "border-primary bg-primary text-primary-foreground" : "border-border"
              }`}>
                {isSel ? "✓" : ""}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
      {!checked ? (
        <button
          disabled={sel.size === 0}
          onClick={() => { setChecked(true); onCheck(sel.size === want.size && [...sel].every((i) => want.has(i))); }}
          className="w-full rounded-lg bg-primary py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-30"
        >
          Check answer
        </button>
      ) : (
        <Verdict ok={correct} />
      )}
    </div>
  );
}

function Verdict({ ok }: { ok: boolean }) {
  return (
    <div className={`rounded-lg border px-4 py-3 text-sm font-semibold ${
      ok ? "border-green-400/40 bg-green-400/10 text-green-300" : "border-red-400/40 bg-red-400/10 text-red-300"
    }`}>
      {ok ? "✓ Correct" : "✗ Not quite — review the explanation below"}
    </div>
  );
}

/* ---------- Session shell ---------- */
export default function PBQSession({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState<PBQ[]>(() => ALL_PBQS);
  const [idx, setIdx] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);

  const pbq = queue[idx];
  const score = Object.values(results).filter(Boolean).length;

  const handleCheck = (ok: boolean) => {
    setAnswered(true);
    setResults((r) => ({ ...r, [pbq.id]: ok }));
  };

  const next = () => {
    if (idx + 1 >= queue.length) setDone(true);
    else { setIdx((i) => i + 1); setAnswered(false); }
  };

  const retryMissed = () => {
    const missed = queue.filter((q) => !results[q.id]);
    if (missed.length === 0) return;
    setQueue(missed);
    setIdx(0);
    setResults({});
    setAnswered(false);
    setDone(false);
  };

  /* ----- results screen ----- */
  if (done) {
    const total = queue.length;
    const pct = Math.round((score / total) * 100);
    return (
      <div className="mx-auto w-full max-w-3xl px-4 pb-16">
        <div className="card-glow rounded-2xl border border-border bg-card p-6 text-center md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">PBQ session complete</p>
          <p className="mt-3 text-5xl font-bold">{pct}%</p>
          <p className="mt-1 text-sm text-muted-foreground">{score} of {total} sims correct</p>
          {score < total && (
            <div className="mt-6 rounded-xl border border-border bg-background/50 p-4 text-left">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Missed sims</p>
              <ul className="space-y-1 text-sm">
                {queue.filter((q) => !results[q.id]).map((q) => (
                  <li key={q.id} className="text-muted-foreground">✗ {q.title}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            {score < total && (
              <button onClick={retryMissed} className="rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:opacity-90">
                Retry missed
              </button>
            )}
            <button onClick={onExit} className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-secondary">
              Back to dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const d = domainOf(pbq.domain);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16">
      {/* header */}
      <div className="mb-5 flex items-center justify-between">
        <button onClick={onExit} className="rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          ← Exit
        </button>
        <span className="font-mono text-xs text-muted-foreground">{idx + 1} / {queue.length}</span>
      </div>
      <div className="mb-2 h-1 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((idx + 1) / queue.length) * 100}%` }} />
      </div>

      <div className="card-glow rounded-2xl border border-border bg-card p-5 md:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider" style={{ backgroundColor: `${d.color}1f`, color: d.color }}>
            {d.code} {d.title}
          </span>
          <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-muted-foreground">
            {KIND_LABEL[pbq.kind]}
          </span>
        </div>
        <h2 className="mb-2 text-lg font-semibold md:text-xl">{pbq.title}</h2>
        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{pbq.prompt}</p>

        {pbq.kind === "ordering" && <OrderingCard key={pbq.id + idx} pbq={pbq} onCheck={handleCheck} />}
        {pbq.kind === "matching" && <MatchingCard key={pbq.id + idx} pbq={pbq} onCheck={handleCheck} />}
        {pbq.kind === "multiselect" && <MultiCard key={pbq.id + idx} pbq={pbq} onCheck={handleCheck} />}

        {answered && (
          <div className="mt-4">
            <div className="rounded-xl border border-border bg-secondary/40 p-4">
              <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-primary">Why</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{pbq.explanation}</p>
            </div>
            <button onClick={next} className="mt-4 w-full rounded-lg bg-primary py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90">
              {idx + 1 >= queue.length ? "See results →" : "Next sim →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
