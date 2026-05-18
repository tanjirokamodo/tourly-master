import { describe, expect, it } from "vitest";
import { applyFilters, parseFilters } from "@/lib/filters";
import { tours } from "@/data/tours";

describe("applyFilters", () => {
  it("returns the full list when no filters are set", () => {
    expect(applyFilters(tours, {})).toHaveLength(tours.length);
  });

  it("filters by continent", () => {
    const result = applyFilters(tours, { continent: "Asia" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((t) => t.continent === "Asia")).toBe(true);
  });

  it("filters by maxPrice inclusive", () => {
    const result = applyFilters(tours, { maxPrice: 1800 });
    expect(result.every((t) => t.price <= 1800)).toBe(true);
  });

  it("matches the search term across title and tags", () => {
    const result = applyFilters(tours, { q: "patagonia" });
    expect(result).toHaveLength(1);
    expect(result[0]!.slug).toBe("patagonia-w-trek");
  });

  it("sorts by price ascending", () => {
    const result = applyFilters(tours, { sort: "price-asc" });
    for (let i = 1; i < result.length; i++) {
      expect(result[i]!.price).toBeGreaterThanOrEqual(result[i - 1]!.price);
    }
  });

  it("combines filters with AND semantics", () => {
    const result = applyFilters(tours, { continent: "Asia", maxPrice: 2000 });
    expect(result.every((t) => t.continent === "Asia" && t.price <= 2000)).toBe(true);
  });
});

describe("parseFilters", () => {
  it("ignores unknown keys and parses numeric ones", () => {
    const params = new URLSearchParams("continent=Asia&maxPrice=1500&unknown=x");
    const f = parseFilters(params);
    expect(f.continent).toBe("Asia");
    expect(f.maxPrice).toBe(1500);
  });

  it("returns undefined for absent keys", () => {
    expect(parseFilters({})).toEqual({
      q: undefined,
      continent: undefined,
      maxPrice: undefined,
      minDuration: undefined,
      difficulty: undefined,
      month: undefined,
      sort: undefined,
    });
  });

  it("drops invalid numbers", () => {
    const f = parseFilters({ maxPrice: "not-a-number" });
    expect(f.maxPrice).toBeUndefined();
  });
});
