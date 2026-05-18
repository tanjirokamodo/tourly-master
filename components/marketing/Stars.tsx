import { Star } from "lucide-react";

export function Stars({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${value.toFixed(1)} out of ${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5"
          fill={i < Math.round(value) ? "currentColor" : "none"}
          stroke="currentColor"
          aria-hidden
        />
      ))}
    </div>
  );
}
