"use client";

import { CalendarDays, MapPin, Search, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Container } from "@/components/ui/Container";

export function SearchTeaser() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [pax, setPax] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    router.push(`/tours${params.size ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="relative -mt-20 sm:-mt-24">
      <Container>
        <form
          onSubmit={onSubmit}
          className="grid gap-3 rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-4 shadow-card sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-end lg:gap-2 lg:p-3"
          aria-label="Quick tour search"
        >
          <Field icon={<MapPin className="h-4 w-4" aria-hidden />} label="Destination" htmlFor="q">
            <input
              id="q"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Patagonia, Kyoto…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--fg-muted)]"
            />
          </Field>
          <Field icon={<Users className="h-4 w-4" aria-hidden />} label="Travellers" htmlFor="pax">
            <input
              id="pax"
              type="number"
              min={1}
              max={20}
              value={pax}
              onChange={(e) => setPax(e.target.value)}
              placeholder="No. of people"
              className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--fg-muted)]"
            />
          </Field>
          <Field icon={<CalendarDays className="h-4 w-4" aria-hidden />} label="From" htmlFor="from">
            <input
              id="from"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            />
          </Field>
          <Field icon={<CalendarDays className="h-4 w-4" aria-hidden />} label="To" htmlFor="to">
            <input
              id="to"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            />
          </Field>
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 self-stretch rounded-pill bg-brand-600 px-6 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-700 sm:col-span-2 lg:col-span-1"
          >
            <Search className="h-4 w-4" aria-hidden /> Search
          </button>
        </form>
      </Container>
    </div>
  );
}

function Field({
  icon,
  label,
  htmlFor,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="flex items-center gap-3 rounded-card px-3 py-2 transition-colors focus-within:bg-brand-50/60 dark:focus-within:bg-ink-700/50"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 dark:bg-ink-700 dark:text-brand-300">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
          {label}
        </span>
        {children}
      </span>
    </label>
  );
}
