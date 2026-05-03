import { Star } from "lucide-react";

export const Stars = ({ rating = 5, size = 14 }: { rating?: number; size?: number }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        style={{ width: size, height: size }}
        className={i < rating ? "fill-star text-star" : "fill-muted text-muted"}
      />
    ))}
  </div>
);
