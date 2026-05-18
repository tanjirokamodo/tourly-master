import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Journal",
  description: "Field notes, photo essays, and pre-trip reading from Tourly guides and travellers.",
};

const posts = [
  {
    slug: "patagonia-in-three-weathers",
    title: "Patagonia in three weathers",
    summary: "Why the W-Trek you remember has more to do with the wind than the route.",
    date: "2026-03-12",
    published: true,
  },
  {
    slug: "the-case-for-pyrgos",
    title: "The case for Pyrgos",
    summary: "Skip Oia. The cave houses on the other side of the caldera are the real Santorini.",
    date: "2026-02-04",
    published: false,
  },
  {
    slug: "kyoto-before-the-crowd",
    title: "Kyoto, before the crowd",
    summary: "A morning walk through Higashiyama at 5:45am, and the kissaten that opens for it.",
    date: "2026-01-19",
    published: false,
  },
];

export default function JournalPage() {
  return (
    <div className="py-20">
      <Container className="max-w-3xl">
        <p className="eyebrow">Field notes</p>
        <h1 className="heading-display mt-2 text-4xl sm:text-5xl">Journal</h1>
        <p className="mt-4 text-[var(--fg-muted)]">
          Photo essays, route notes, and pre-trip reading from guides and travellers.
        </p>

        <ul className="mt-12 divide-y divide-[var(--border)]">
          {posts.map((p) => {
            const inner = (
              <>
                <time className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                  {new Date(p.date).toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric" })}
                  {!p.published && (
                    <span className="ml-2 rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] tracking-widest text-[var(--fg-muted)]">
                      Coming soon
                    </span>
                  )}
                </time>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[var(--fg)] transition-colors group-hover:text-brand-600 sm:text-3xl">
                  {p.title}
                </h2>
                <p className="mt-2 text-[var(--fg-muted)]">{p.summary}</p>
                {p.published && (
                  <span className="mt-3 inline-block text-sm font-semibold text-brand-600">
                    Read essay →
                  </span>
                )}
              </>
            );
            return (
              <li key={p.slug} className="group py-8">
                {p.published ? (
                  <Link href={`/journal/${p.slug}`} className="block">
                    {inner}
                  </Link>
                ) : (
                  <div className="block opacity-60">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-sm text-[var(--fg-muted)]">
          More essays in the works. Subscribe in the footer for one short letter per month.
        </p>
      </Container>
    </div>
  );
}
