"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useWishlist } from "@/hooks/useWishlist";

interface Props {
  slug: string;
  variant?: "icon" | "button";
  className?: string;
}

export function WishlistButton({ slug, variant = "icon", className }: Props) {
  const toggle = useWishlist((s) => s.toggle);
  const has = useWishlist((s) => s.slugs.includes(slug));
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const active = hydrated && has;
  const label = active ? "Remove from wishlist" : "Save to wishlist";

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={() => toggle(slug)}
        aria-pressed={active}
        aria-label={label}
        className={cn(
          "inline-flex items-center gap-2 rounded-pill border-2 px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider transition-all",
          active
            ? "border-coral-500 bg-coral-500 text-white hover:bg-coral-600"
            : "border-[var(--border)] text-[var(--fg)] hover:border-coral-500 hover:text-coral-500",
          className,
        )}
      >
        <Heart className="h-4 w-4" fill={active ? "currentColor" : "none"} aria-hidden />
        {active ? "Saved" : "Save trip"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      aria-pressed={active}
      aria-label={label}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink-700 shadow-sm transition-all hover:scale-105 dark:bg-ink-800/95 dark:text-ink-100",
        active && "text-coral-500",
        className,
      )}
    >
      <Heart
        className="h-4 w-4 transition-transform"
        fill={active ? "currentColor" : "none"}
        aria-hidden
      />
    </button>
  );
}
