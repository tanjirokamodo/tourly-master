import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function JournalPostLayout({ children }: { children: React.ReactNode }) {
  return (
    <article className="py-16">
      <Container className="max-w-2xl">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> All field notes
        </Link>
        <div className="mt-8">{children}</div>

        <hr className="my-16 border-[var(--border)]" />

        <div className="rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-center">
          <p className="font-display text-lg font-extrabold">Want to walk this route?</p>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            The Patagonia W-Trek is part of our small-group catalogue.
          </p>
          <Link
            href="/tours/patagonia-w-trek"
            className="mt-4 inline-flex items-center gap-1 rounded-pill bg-brand-600 px-5 py-2 font-display text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-700"
          >
            See the trip
          </Link>
        </div>
      </Container>
    </article>
  );
}
