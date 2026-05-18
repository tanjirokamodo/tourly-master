import Image from "next/image";
import { ArrowRight, MapPinned } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-8 pb-24 sm:pt-12 lg:pt-16"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/30 via-ink-900/50 to-ink-900/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_var(--color-brand-500)_0%,_transparent_50%)] opacity-25 mix-blend-overlay" />
      </div>

      <Container className="relative pt-24 pb-12 sm:pt-32 lg:pt-40">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-white backdrop-blur">
            <MapPinned className="h-3.5 w-3.5" aria-hidden /> Curated · Small groups · 28 countries
          </span>
          <h1
            id="hero-heading"
            className="heading-display mt-6 text-balance text-4xl text-white sm:text-5xl lg:text-6xl"
          >
            Find the trip you didn't know you were looking for.
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg text-white/85">
            Tourly curates small-group journeys to lesser-known corners of the world. Browse
            hand-picked tours, build a wishlist, and start planning — without the cruise-ship crush.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/tours" variant="primary" size="lg">
              Explore tours <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button
              href="#how"
              variant="outline"
              size="lg"
              className="border-white/70 text-white hover:bg-white/10"
            >
              How we plan trips
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4">
            {[
              { k: "Tours", v: "40+" },
              { k: "Countries", v: "28" },
              { k: "Avg rating", v: "4.8★" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="text-xs uppercase tracking-widest text-white/60">{s.k}</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-white">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
