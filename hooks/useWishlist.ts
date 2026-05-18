"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  slugs: string[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  clear: () => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      slugs: [],
      has: (slug) => get().slugs.includes(slug),
      toggle: (slug) =>
        set((s) => ({
          slugs: s.slugs.includes(slug)
            ? s.slugs.filter((x) => x !== slug)
            : [...s.slugs, slug],
        })),
      clear: () => set({ slugs: [] }),
    }),
    { name: "tourly:wishlist", version: 1 },
  ),
);

/**
 * Stable counter for header badge — avoids hydration mismatch by returning 0
 * until the store has rehydrated from localStorage.
 */
export function useWishlistCount() {
  const slugs = useWishlist((s) => s.slugs);
  const hydrated = useWishlistHydrated();
  return hydrated ? slugs.length : 0;
}

import { useEffect, useState } from "react";

function useWishlistHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
