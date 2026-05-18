import type { Destination } from "@/lib/types";

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const destinations: Destination[] = [
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    image: u("1503152394-c571994fd383"),
    rating: 4.8,
    summary: "Whitewashed caldera villages, volcanic beaches, and assyrtiko vines clinging to ash soil.",
  },
  {
    slug: "patagonia",
    name: "Patagonia",
    country: "Chile",
    image: u("1531065208531-4036c0dba3ca"),
    rating: 4.9,
    summary: "Wind-scoured granite towers, ice-cold lakes, and the world's most photogenic refugios.",
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    image: u("1493976040374-85c8e12f0c0e"),
    rating: 4.9,
    summary: "Temple gardens, kaiseki dinners, and walking the Higashiyama hills at first light.",
  },
];
