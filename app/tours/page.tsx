import type { Metadata } from "next";
import { ToursFilters } from "@/components/marketing/ToursFilters";
import { TourCard } from "@/components/marketing/TourCard";
import { Container } from "@/components/ui/Container";
import { tours } from "@/data/tours";
import { applyFilters, parseFilters } from "@/lib/filters";

export const metadata: Metadata = {
  title: "All tours",
  description: "Browse Tourly's full collection of small-group tours — filter by continent, price, duration, difficulty and season.",
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ToursPage({ searchParams }: Props) {
  const sp = await searchParams;
  const filters = parseFilters(sp);
  const results = applyFilters(tours, filters);

  return (
    <div className="pt-12 pb-20">
      <Container>
        <div className="max-w-2xl">
          <p className="eyebrow">The catalogue</p>
          <h1 className="heading-display mt-2 text-4xl sm:text-5xl">All tours</h1>
          <p className="mt-3 text-[var(--fg-muted)]">
            {results.length} {results.length === 1 ? "trip" : "trips"} matching your filters. Use the
            controls below to narrow by continent, price, duration, difficulty, or month.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside aria-label="Filters">
            <ToursFilters />
          </aside>

          {results.length === 0 ? (
            <div className="rounded-card border border-dashed border-[var(--border)] p-10 text-center">
              <h2 className="font-display text-xl font-extrabold">No trips match those filters.</h2>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                Try clearing one of the filters — most travellers find their fit within two clicks.
              </p>
            </div>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
              {results.map((t, i) => (
                <li key={t.slug}>
                  <TourCard tour={t} priority={i < 2} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </div>
  );
}
