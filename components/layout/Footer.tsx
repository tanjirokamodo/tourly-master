import Link from "next/link";
import { Instagram, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <Container className="grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-[var(--fg-muted)]">{siteConfig.description}</p>
          <ul className="mt-6 flex gap-3">
            <li>
              <a
                href={siteConfig.social.instagram}
                aria-label="Instagram"
                rel="noreferrer noopener"
                target="_blank"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-brand-500 hover:text-brand-600"
              >
                <Instagram className="h-4 w-4" aria-hidden />
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.twitter}
                aria-label="Twitter"
                rel="noreferrer noopener"
                target="_blank"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-brand-500 hover:text-brand-600"
              >
                <Twitter className="h-4 w-4" aria-hidden />
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.youtube}
                aria-label="YouTube"
                rel="noreferrer noopener"
                target="_blank"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-brand-500 hover:text-brand-600"
              >
                <Youtube className="h-4 w-4" aria-hidden />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[var(--fg)]">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[var(--fg-muted)]">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-brand-500" aria-hidden />
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-brand-500" aria-hidden />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-brand-600">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-brand-500" aria-hidden />
              <address className="not-italic">{siteConfig.contact.address}</address>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[var(--fg)]">
            Field notes
          </h3>
          <p className="mt-4 text-sm text-[var(--fg-muted)]">
            One short letter a month. New trips, photo essays, no fluff.
          </p>
          <NewsletterForm className="mt-4" />
        </div>
      </Container>

      <div className="border-t border-[var(--border)]">
        <Container className="flex flex-col gap-3 py-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Tourly. Built by Nikhil Regula.</p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacy" className="hover:text-brand-600">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-brand-600">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-600">
                FAQ
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
