export type Continent =
  | "Africa"
  | "Asia"
  | "Europe"
  | "North America"
  | "Oceania"
  | "South America";

export type Difficulty = "easy" | "moderate" | "challenging";

export interface Tour {
  slug: string;
  title: string;
  summary: string;
  longDescription: string;
  country: string;
  continent: Continent;
  /** Primary hero image, served from /public/images/tours/<slug>.jpg */
  image: string;
  /** Additional images for the carousel on the detail page */
  gallery: string[];
  /** USD per person */
  price: number;
  durationDays: number;
  groupSize: number;
  difficulty: Difficulty;
  /** Average review rating 0–5 */
  rating: number;
  reviewCount: number;
  /** Best months to travel, e.g. ["Apr", "May", "Sep"] */
  bestMonths: string[];
  highlights: string[];
  tags: string[];
  /** Map pin */
  coordinates: { lat: number; lng: number };
  /** Photo attribution */
  credit?: { name: string; url: string };
}

export interface Destination {
  slug: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  summary: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export interface Filters {
  q?: string;
  continent?: Continent;
  maxPrice?: number;
  minDuration?: number;
  difficulty?: Difficulty;
  month?: string;
  sort?: "price-asc" | "price-desc" | "rating-desc" | "duration-asc";
}
