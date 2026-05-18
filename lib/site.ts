export const siteConfig = {
  name: "Tourly",
  tagline: "Find the trip you didn't know you were looking for.",
  description:
    "Tourly curates small-group journeys to lesser-known corners of the world. Browse hand-picked tours, build a wishlist, and start planning.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tourly-master-chi.vercel.app",
  author: { name: "Nikhil Regula", url: "https://github.com/" },
  contact: {
    email: "hello@tourly.example.com",
    phone: "+1 (555) 014-0190",
    address: "3146 Koontz Lane, California",
  },
  social: {
    instagram: "https://instagram.com/",
    twitter: "https://twitter.com/",
    youtube: "https://youtube.com/",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Tours", href: "/tours" },
    { label: "Destinations", href: "/#destinations" },
    { label: "Journal", href: "/journal" },
    { label: "Wishlist", href: "/wishlist" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
