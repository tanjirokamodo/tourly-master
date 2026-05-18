"use client";

import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useTransition } from "react";
import { cn } from "@/lib/cn";

const continents = ["Africa", "Asia", "Europe", "North America", "Oceania", "South America"] as const;
const difficulties = [
  { v: "easy", label: "Easy" },
  { v: "moderate", label: "Moderate" },
  { v: "challenging", label: "Challenging" },
] as const;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const sortOptions = [
  { v: "", label: "Featured" },
  { v: "price-asc", label: "Price · low to high" },
  { v: "price-desc", label: "Price · high to low" },
  { v: "rating-desc", label: "Rating · best first" },
  { v: "duration-asc", label: "Duration · short first" },
];

export function ToursFilters() {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, start] = useTransition();

  const set = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString());
      if (!value) next.delete(key);
      else next.set(key, value);
      start(() => router.replace(`/tours${next.size ? `?${next.toString()}` : ""}`, { scroll: false }));
    },
    [params, router],
  );

  const activeCount = useMemo(() => {
    const keys = ["q", "continent", "maxPrice", "minDuration", "difficulty", "month", "sort"];
    return keys.filter((k) => params.get(k)).length;
  }, [params]);

  return (
    <div
      aria-busy={pending}
      className="sticky top-24 flex flex-col gap-6 rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-bold uppercase tracking-widest">Filters</h2>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={() => start(() => router.replace("/tours", { scroll: false }))}
            className="inline-flex items-center gap-1 text-xs text-coral-600 hover:underline"
          >
            <X className="h-3.5 w-3.5" aria-hidden /> Clear all ({activeCount})
          </button>
        )}
      </div>

      <FilterGroup label="Search">
        <input
          type="search"
          defaultValue={params.get("q") ?? ""}
          placeholder="Patagonia, ryokan…"
          onChange={(e) => set("q", e.target.value || null)}
          className="w-full rounded-pill border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm outline-none focus-visible:border-brand-500"
        />
      </FilterGroup>

      <FilterGroup label="Continent">
        <div className="flex flex-wrap gap-1.5">
          {continents.map((c) => (
            <Chip
              key={c}
              active={params.get("continent") === c}
              onClick={() => set("continent", params.get("continent") === c ? null : c)}
            >
              {c}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label={`Max price · $${params.get("maxPrice") ?? "any"}`}>
        <input
          type="range"
          min={500}
          max={4000}
          step={100}
          defaultValue={params.get("maxPrice") ?? 4000}
          onChange={(e) => set("maxPrice", e.target.value === "4000" ? null : e.target.value)}
          className="w-full accent-brand-600"
          aria-label="Maximum price"
        />
      </FilterGroup>

      <FilterGroup label="Difficulty">
        <div className="flex flex-wrap gap-1.5">
          {difficulties.map((d) => (
            <Chip
              key={d.v}
              active={params.get("difficulty") === d.v}
              onClick={() => set("difficulty", params.get("difficulty") === d.v ? null : d.v)}
            >
              {d.label}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Best month">
        <div className="grid grid-cols-4 gap-1.5">
          {months.map((m) => (
            <Chip
              key={m}
              active={params.get("month") === m}
              onClick={() => set("month", params.get("month") === m ? null : m)}
            >
              {m}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Sort by">
        <select
          defaultValue={params.get("sort") ?? ""}
          onChange={(e) => set("sort", e.target.value || null)}
          className="w-full rounded-pill border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm outline-none focus-visible:border-brand-500"
        >
          {sortOptions.map((s) => (
            <option key={s.v || "feat"} value={s.v}>
              {s.label}
            </option>
          ))}
        </select>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--fg-muted)]">
        {label}
      </p>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        active
          ? "border-brand-600 bg-brand-600 text-white"
          : "border-[var(--border)] bg-transparent text-[var(--fg)] hover:border-brand-500 hover:text-brand-600",
      )}
    >
      {children}
    </button>
  );
}
