import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Users } from "lucide-react";
import type { Tour } from "@/lib/types";
import { Stars } from "./Stars";
import { WishlistButton } from "./WishlistButton";

export function TourCard({ tour, priority = false }: { tour: Tour; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <Link href={`/tours/${tour.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
          {tour.continent}
        </span>
      </Link>
      <WishlistButton slug={tour.slug} className="absolute right-4 top-4" />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
          <span className="inline-flex items-center gap-1 text-coral-500">
            <Stars value={tour.rating} />
          </span>
          <span className="font-semibold text-[var(--fg)]">{tour.rating.toFixed(1)}</span>
          <span aria-hidden>·</span>
          <span>{tour.reviewCount} reviews</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-extrabold text-[var(--fg)]">
          <Link
            href={`/tours/${tour.slug}`}
            className="transition-colors hover:text-brand-600 focus-visible:text-brand-600"
          >
            {tour.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-[var(--fg-muted)]">{tour.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--fg-muted)]">
          <li className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-brand-500" aria-hidden />
            {tour.durationDays}D / {tour.durationDays - 1}N
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-brand-500" aria-hidden />
            max {tour.groupSize}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand-500" aria-hidden />
            {tour.country}
          </li>
        </ul>

        <div className="mt-5 flex items-end justify-between border-t border-[var(--border)] pt-4">
          <p className="font-display">
            <span className="text-2xl font-extrabold text-[var(--fg)]">
              ${tour.price.toLocaleString()}
            </span>
            <span className="ml-1 text-xs font-medium text-[var(--fg-muted)]">/ person</span>
          </p>
          <Link
            href={`/tours/${tour.slug}`}
            className="inline-flex items-center gap-1 rounded-pill bg-coral-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-coral-600"
          >
            View trip
          </Link>
        </div>
      </div>
    </article>
  );
}
