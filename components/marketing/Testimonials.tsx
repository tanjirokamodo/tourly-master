import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Stars } from "./Stars";

export function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((t) => (
        <figure
          key={t.id}
          className="relative flex flex-col rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-card"
        >
          <Quote
            className="absolute right-5 top-5 h-8 w-8 text-brand-100 dark:text-ink-700"
            aria-hidden
          />
          <span className="text-coral-500">
            <Stars value={t.rating} />
          </span>
          <blockquote className="mt-4 text-[var(--fg)]">"{t.quote}"</blockquote>
          <figcaption className="mt-6 text-sm text-[var(--fg-muted)]">
            <span className="font-semibold text-[var(--fg)]">{t.name}</span>, {t.location}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
