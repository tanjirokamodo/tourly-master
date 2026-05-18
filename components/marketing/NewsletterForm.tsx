"use client";

import { Check, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("err");
      return;
    }
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 600));
    setStatus("ok");
    setEmail("");
  };

  return (
    <form onSubmit={submit} noValidate className={cn("flex flex-col gap-2", className)}>
      <div className="flex overflow-hidden rounded-pill border border-[var(--border)] bg-[var(--bg)] focus-within:border-brand-500">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "loading") setStatus("idle");
          }}
          required
          placeholder="you@somewhere.com"
          className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-[var(--fg-muted)]"
          aria-describedby="newsletter-msg"
          aria-invalid={status === "err"}
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="inline-flex items-center justify-center bg-brand-600 px-4 text-white transition-colors hover:bg-brand-700"
          disabled={status === "loading"}
        >
          {status === "ok" ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
        </button>
      </div>
      <p
        id="newsletter-msg"
        role="status"
        className={cn(
          "min-h-[1.25rem] text-xs",
          status === "err" && "text-coral-600",
          status === "ok" && "text-brand-600",
          status === "idle" && "text-[var(--fg-muted)]",
        )}
      >
        {status === "err" && "Please enter a valid email address."}
        {status === "ok" && "You're in. Check your inbox."}
        {status === "loading" && "Sending…"}
        {status === "idle" && "No spam. Unsubscribe anytime."}
      </p>
    </form>
  );
}
