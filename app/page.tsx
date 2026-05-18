import { Compass, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { DestinationCard } from "@/components/marketing/DestinationCard";
import { Gallery } from "@/components/marketing/Gallery";
import { Hero } from "@/components/marketing/Hero";
import { SearchTeaser } from "@/components/marketing/SearchTeaser";
import { Testimonials } from "@/components/marketing/Testimonials";
import { TourCard } from "@/components/marketing/TourCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";

const valueProps = [
  {
    icon: Compass,
    title: "Curated, not catalogued",
    body: "Forty trips, hand-picked. We say no to a lot so the list stays meaningful.",
  },
  {
    icon: HeartHandshake,
    title: "Local-led, always",
    body: "Every itinerary is built with a guide who lives there. No parachuted experts.",
  },
  {
    icon: Leaf,
    title: "Slow on purpose",
    body: "Smaller groups, longer lunches, fewer transit days. Time is the real luxury.",
  },
  {
    icon: ShieldCheck,
    title: "Flexible by default",
    body: "Full refund 60 days out. Reschedule once, free, up to 14 days before departure.",
  },
];

export default function HomePage() {
  const featuredTours = tours.slice(0, 3);

  return (
    <>
      <Hero />
      <SearchTeaser />

      <Section
        id="how"
        eyebrow="Why Tourly"
        title="Travel that earns its place on your calendar"
        intro="We're a small team that plans trips the way we'd want one planned for us — slowly, locally, and with one eye on the things you'll actually remember."
      >
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-card transition-shadow hover:shadow-card-hover">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-700 dark:bg-ink-700 dark:text-brand-300">
                  <v.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="font-display text-base font-extrabold uppercase tracking-wide">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section
        id="destinations"
        eyebrow="Uncover places"
        title="Popular destinations"
        intro="A starting point — not a shortlist. Each links into the catalogue with the matching tours pre-filtered."
        className="bg-[var(--bg-elevated)]/50"
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <Reveal as="li" key={d.slug} delay={i * 0.07}>
              <DestinationCard destination={d} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Button href="/tours" variant="primary">
            See all destinations
          </Button>
        </div>
      </Section>

      <Section
        id="packages"
        eyebrow="Featured trips"
        title="Three to consider this season"
      >
        <ul className="grid gap-6 lg:grid-cols-3">
          {featuredTours.map((t, i) => (
            <Reveal as="li" key={t.slug} delay={i * 0.08}>
              <TourCard tour={t} priority={i === 0} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Button href="/tours" variant="primary">
            View all tours
          </Button>
        </div>
      </Section>

      <Section
        id="gallery"
        eyebrow="From the road"
        title="Photos from travellers"
        intro="A rolling selection from the last twelve months — sent in by Tourly travellers, posted with permission."
        className="bg-[var(--bg-elevated)]/50"
      >
        <Reveal>
          <Gallery />
        </Reveal>
      </Section>

      <Section eyebrow="Word of mouth" title="What travellers say">
        <Reveal>
          <Testimonials />
        </Reveal>
      </Section>

      <CtaBanner />
    </>
  );
}
