import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/lib/types";
import { Stars } from "./Stars";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/tours?continent=&q=${encodeURIComponent(destination.name)}`}
      className="group relative block overflow-hidden rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-900/85 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand-700">
          <span className="text-coral-500">
            <Stars value={destination.rating} />
          </span>
          <span>{destination.rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
          {destination.country}
        </p>
        <h3 className="mt-1 font-display text-xl font-extrabold text-[var(--fg)]">
          {destination.name}
        </h3>
        <p className="mt-2 text-sm text-[var(--fg-muted)]">{destination.summary}</p>
      </div>
    </Link>
  );
}
