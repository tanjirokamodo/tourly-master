import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Check, Clock, MapPin, Mountain, Users } from "lucide-react";
import { Stars } from "@/components/marketing/Stars";
import { WishlistButton } from "@/components/marketing/WishlistButton";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getTour, tours } from "@/data/tours";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) return {};
  return {
    title: tour.title,
    description: tour.summary,
    openGraph: { title: tour.title, description: tour.summary, images: [tour.image] },
  };
}

const difficultyLabel = { easy: "Easy", moderate: "Moderate", challenging: "Challenging" } as const;

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const related = tours.filter((t) => t.slug !== tour.slug && t.continent === tour.continent).slice(0, 2);

  return (
    <article className="pb-24">
      <div className="relative h-[58vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/35 to-ink-900/10" />
        <Container className="relative flex h-full flex-col justify-end pb-10 text-white">
          <Link
            href="/tours"
            className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> All tours
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-brand-200">
            {tour.continent} · {tour.country}
          </span>
          <h1 className="heading-display mt-2 max-w-3xl text-4xl text-white sm:text-5xl lg:text-6xl">
            {tour.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-coral-400">
                <Stars value={tour.rating} />
              </span>
              <strong className="text-white">{tour.rating.toFixed(1)}</strong>
              <span className="text-white/70">({tour.reviewCount} reviews)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden /> {tour.durationDays} days
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4" aria-hidden /> Max {tour.groupSize}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mountain className="h-4 w-4" aria-hidden /> {difficultyLabel[tour.difficulty]}
            </span>
          </div>
        </Container>
      </div>

      <Container className="mt-12 grid gap-12 lg:grid-cols-[1fr_360px]">
        <div>
          <section aria-labelledby="overview">
            <h2 id="overview" className="font-display text-2xl font-extrabold">
              The trip in short
            </h2>
            <p className="mt-3 text-pretty text-lg leading-relaxed text-[var(--fg)]">{tour.summary}</p>
            <p className="mt-4 text-[var(--fg-muted)]">{tour.longDescription}</p>
          </section>

          <section className="mt-10" aria-labelledby="highlights">
            <h2 id="highlights" className="font-display text-2xl font-extrabold">
              Highlights
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {tour.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                  <span className="text-sm">{h}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10" aria-labelledby="gallery">
            <h2 id="gallery" className="font-display text-2xl font-extrabold">
              Gallery
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {tour.gallery.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[4/3] overflow-hidden rounded-card border border-[var(--border)]"
                >
                  <Image
                    src={src}
                    alt={`${tour.title} — photo ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            {tour.credit && (
              <p className="mt-3 text-xs text-[var(--fg-muted)]">
                Photography by{" "}
                <a
                  href={tour.credit.url}
                  rel="noreferrer noopener"
                  target="_blank"
                  className="underline hover:text-brand-600"
                >
                  {tour.credit.name}
                </a>{" "}
                via Unsplash.
              </p>
            )}
          </section>

          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related">
              <h2 id="related" className="font-display text-2xl font-extrabold">
                Travellers also booked
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/tours/${r.slug}`}
                      className="group flex gap-4 rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-3 transition-shadow hover:shadow-card"
                    >
                      <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg">
                        <Image src={r.image} alt={r.title} fill sizes="128px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                          {r.country}
                        </p>
                        <h3 className="font-display text-base font-extrabold group-hover:text-brand-600">
                          {r.title}
                        </h3>
                        <p className="mt-1 text-sm font-semibold">
                          ${r.price.toLocaleString()}
                          <span className="ml-1 text-xs font-normal text-[var(--fg-muted)]">
                            / person
                          </span>
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-card">
            <p className="font-display">
              <span className="text-3xl font-extrabold">${tour.price.toLocaleString()}</span>
              <span className="ml-1 text-sm text-[var(--fg-muted)]">/ person</span>
            </p>
            <p className="mt-1 text-xs text-[var(--fg-muted)]">
              All-inclusive · 60-day refund · Reschedule once free
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-y-3 text-sm">
              <Detail icon={Clock} label="Duration">
                {tour.durationDays} days
              </Detail>
              <Detail icon={Users} label="Group size">
                Max {tour.groupSize}
              </Detail>
              <Detail icon={MapPin} label="Country">
                {tour.country}
              </Detail>
              <Detail icon={Mountain} label="Difficulty">
                {difficultyLabel[tour.difficulty]}
              </Detail>
              <Detail icon={Calendar} label="Best months" className="col-span-2">
                {tour.bestMonths.join(", ")}
              </Detail>
            </dl>

            <div className="mt-6 flex flex-col gap-2">
              <Button href="/contact" variant="primary" className="w-full">
                Enquire about this trip
              </Button>
              <WishlistButton slug={tour.slug} variant="button" className="w-full justify-center" />
              <Button href="/tours" variant="outline" className="w-full">
                Browse other tours
              </Button>
            </div>
          </div>
        </aside>
      </Container>
    </article>
  );
}

function Detail({
  icon: Icon,
  label,
  children,
  className,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--fg-muted)]">
        <Icon className="h-3.5 w-3.5" aria-hidden /> {label}
      </dt>
      <dd className="mt-1 font-semibold text-[var(--fg)]">{children}</dd>
    </div>
  );
}
