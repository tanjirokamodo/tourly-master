"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useWishlistCount } from "@/hooks/useWishlist";
import { cn } from "@/lib/cn";

export function WishlistBadge({ className }: { className?: string }) {
  const count = useWishlistCount();
  return (
    <Link
      href="/wishlist"
      aria-label={count > 0 ? `Wishlist (${count} saved)` : "Wishlist"}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-ink-700 dark:hover:text-brand-300",
        className,
      )}
    >
      <Heart className="h-4 w-4" aria-hidden />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral-500 px-1 text-[10px] font-bold text-white"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
