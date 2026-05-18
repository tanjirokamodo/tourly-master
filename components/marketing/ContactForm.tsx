"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";

type Status = "idle" | "loading" | "ok" | "err";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
      honeypot: String(fd.get("company") ?? ""),
    };

    const v: Record<string, string> = {};
    if (data.name.length < 2) v.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) v.email = "That email doesn't look right.";
    if (data.message.length < 10) v.message = "A line or two so we know what to reply to.";
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setStatus("loading");

    if (data.honeypot) {
      setStatus("ok");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("err");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-card border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-card sm:p-8"
      aria-busy={status === "loading"}
    >
      <Field id="name" label="Your name" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="w-full rounded-pill border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm outline-none focus-visible:border-brand-500"
        />
      </Field>

      <Field id="email" label="Email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-pill border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm outline-none focus-visible:border-brand-500"
        />
      </Field>

      <Field id="message" label="Where are you dreaming of?" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-card border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none focus-visible:border-brand-500"
        />
      </Field>

      {/* honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-pill bg-brand-600 px-6 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-brand-700 disabled:opacity-50"
      >
        {status === "loading" ? "Sending…" : "Send message"}
        <Send className="h-4 w-4" aria-hidden />
      </button>

      <p
        role="status"
        className={cn(
          "text-sm",
          status === "ok" && "text-brand-600",
          status === "err" && "text-coral-600",
        )}
      >
        {status === "ok" && "Thanks — message received. We'll reply within a day."}
        {status === "err" && "Something went wrong. Email us directly while we look into it."}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-widest">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-coral-600">
          {error}
        </p>
      )}
    </div>
  );
}
