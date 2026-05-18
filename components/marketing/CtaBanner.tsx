import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaBanner() {
  return (
    <section id="contact" className="py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-card bg-ink-900 px-6 py-16 text-center sm:px-16">
          <Image
            src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1800&q=80"
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="-z-10 object-cover opacity-30"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-700/70 via-ink-900/70 to-coral-600/40" />
          <p className="eyebrow text-white/80">A short letter once a month</p>
          <h2 className="heading-display mx-auto mt-3 max-w-2xl text-balance text-3xl text-white sm:text-4xl">
            Ready when you are. Tell us where you've been daydreaming about.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/75">
            Send a one-line note. We'll reply within a day with a few tour ideas — no auto-responder,
            no pressure.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="secondary" size="lg">
              Start a conversation
            </Button>
            <Button
              href="/tours"
              variant="outline"
              size="lg"
              className="border-white/70 text-white hover:bg-white/10"
            >
              Browse all tours
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
