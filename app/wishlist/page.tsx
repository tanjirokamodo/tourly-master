"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TourCard } from "@/components/marketing/TourCard";
import { useWishlist } from "@/hooks/useWishlist";
import { tours } from "@/data/tours";

/** Returns true once the component has mounted on the client.  Stable, SSR-safe. */
function useIsHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export default function WishlistPage() {
  const slugs = useWishlist((s) => s.slugs);
  const clear = useWishlist((s) => s.clear);
  const hydrated = useIsHydrated();

  const saved = tours.filter((t) => slugs.includes(t.slug));

  return (
    <div className="py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">For later</p>
            <h1 className="heading-display mt-2 text-4xl sm:text-5xl">Your wishlist</h1>
            <p className="mt-3 max-w-xl text-[var(--fg-muted)]">
              Trips you've saved. Stored locally in your browser — nothing on a server, no account
              required.
            </p>
          </div>
          {hydrated && saved.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="text-sm font-semibold text-coral-600 hover:underline"
            >
              Clear all
            </button>
          )}
        </div>

        {!hydrated ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-card border border-[var(--border)] bg-[var(--bg-elevated)]"
              />
            ))}
          </div>
        ) : saved.length === 0 ? (
          <div className="mt-16 grid place-items-center rounded-card border border-dashed border-[var(--border)] p-16 text-center">
            <Heart className="h-10 w-10 text-coral-500" aria-hidden />
            <h2 className="mt-4 font-display text-2xl font-extrabold">
              Nothing saved yet.
            </h2>
            <p className="mt-2 max-w-md text-sm text-[var(--fg-muted)]">
              Tap the heart on any trip to save it here. Wishlists live in your browser, so they
              follow you across visits but don't sync between devices.
            </p>
            <div className="mt-6">
              <Button href="/tours" variant="primary">
                Browse all tours
              </Button>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-6 text-sm text-[var(--fg-muted)]">
              {saved.length} {saved.length === 1 ? "trip" : "trips"} saved.
            </p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((t) => (
                <li key={t.slug}>
                  <TourCard tour={t} />
                </li>
              ))}
            </ul>
            <p className="mt-12 text-center text-sm text-[var(--fg-muted)]">
              Ready to plan? <Link href="/contact" className="text-brand-600 underline">Send us a message</Link>{" "}
              with the trips you've shortlisted.
            </p>
          </>
        )}
      </Container>
    </div>
  );
}
