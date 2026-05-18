import type { Filters, Tour } from "@/lib/types";

export function applyFilters(tours: Tour[], f: Filters): Tour[] {
  let result = tours;

  if (f.q && f.q.trim()) {
    const q = f.q.toLowerCase();
    result = result.filter((t) =>
      [t.title, t.country, t.summary, ...t.tags].some((s) => s.toLowerCase().includes(q)),
    );
  }
  if (f.continent) {
    result = result.filter((t) => t.continent === f.continent);
  }
  if (typeof f.maxPrice === "number") {
    result = result.filter((t) => t.price <= f.maxPrice!);
  }
  if (typeof f.minDuration === "number") {
    result = result.filter((t) => t.durationDays >= f.minDuration!);
  }
  if (f.difficulty) {
    result = result.filter((t) => t.difficulty === f.difficulty);
  }
  if (f.month) {
    result = result.filter((t) => t.bestMonths.includes(f.month!));
  }

  switch (f.sort) {
    case "price-asc":
      return [...result].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...result].sort((a, b) => b.price - a.price);
    case "rating-desc":
      return [...result].sort((a, b) => b.rating - a.rating);
    case "duration-asc":
      return [...result].sort((a, b) => a.durationDays - b.durationDays);
    default:
      return result;
  }
}

export function parseFilters(params: URLSearchParams | Record<string, string | string[] | undefined>): Filters {
  const get = (k: string): string | undefined => {
    if (params instanceof URLSearchParams) return params.get(k) ?? undefined;
    const v = params[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const num = (k: string) => {
    const v = get(k);
    if (!v) return undefined;
    const n = Number(v);
    return Number.isFinite(n) ? n : undefined;
  };
  return {
    q: get("q"),
    continent: get("continent") as Filters["continent"],
    maxPrice: num("maxPrice"),
    minDuration: num("minDuration"),
    difficulty: get("difficulty") as Filters["difficulty"],
    month: get("month"),
    sort: get("sort") as Filters["sort"],
  };
}
