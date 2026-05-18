import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Tourly — home"
      className={cn(
        "group inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[var(--fg)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden
        className="h-7 w-7 text-brand-500 transition-transform duration-300 group-hover:rotate-45"
      >
        <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M16 5 L20 16 L16 27 L12 16 Z" fill="currentColor" />
      </svg>
      <span>
        tour<span className="text-brand-500">ly</span>
      </span>
    </Link>
  );
}
