import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/marketing/ContactForm";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send the Tourly team a one-line note. We reply within a day.",
};

export default function ContactPage() {
  return (
    <div className="py-20">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow">Say hello</p>
          <h1 className="heading-display mt-2 text-4xl sm:text-5xl">
            Tell us where you've been daydreaming about.
          </h1>
          <p className="mt-4 text-[var(--fg-muted)]">
            One person reads every message, usually within 24 hours. No auto-responders, no
            pre-built sales sequences.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand-700 dark:bg-ink-700 dark:text-brand-300">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--fg-muted)]">Phone</p>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="font-semibold hover:text-brand-600"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand-700 dark:bg-ink-700 dark:text-brand-300">
                <Mail className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--fg-muted)]">Email</p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold hover:text-brand-600"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand-700 dark:bg-ink-700 dark:text-brand-300">
                <MapPin className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--fg-muted)]">Office</p>
                <address className="not-italic font-semibold">{siteConfig.contact.address}</address>
              </div>
            </li>
          </ul>
        </div>

        <ContactForm />
      </Container>
    </div>
  );
}
