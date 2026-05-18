import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About",
  description: "A note about Tourly — why a small team curates a small list.",
};

export default function AboutPage() {
  return (
    <div className="py-20">
      <Container className="max-w-3xl">
        <p className="eyebrow">About</p>
        <h1 className="heading-display mt-2 text-4xl sm:text-5xl">A small team, a short list.</h1>
        <div className="prose-lg mt-8 space-y-6 text-pretty text-[var(--fg)] [&_p]:leading-relaxed">
          <p>
            Tourly started in 2024 when three of us — a guide, a former travel editor, and a
            software engineer — realised every "best of" list was the same fifty places, ranked
            differently. We wanted somewhere to send the friends who asked us where to go.
          </p>
          <p>
            Today we plan forty trips a year across twenty-eight countries. Every itinerary is built
            with a local guide who lives there and stays on the trip from arrival to departure. We
            cap groups at twelve. We don't sell trips we wouldn't take ourselves.
          </p>
          <p>
            This website was built as a Next.js portfolio piece — see the{" "}
            <a href="https://github.com/" className="text-brand-600 underline">
              source code
            </a>{" "}
            for the engineering notes. The travel is real; the bookings are illustrative.
          </p>
        </div>
      </Container>
    </div>
  );
}
