import { Star, StarHalf } from "lucide-react";

interface StarRatingProps {
  rating: number; // 0-100 scale from DB
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function StarRating({ rating, size = "md", className = "" }: StarRatingProps) {
  // Convert 0-100 to 0-5
  const normalizedRating = rating / 20;
  const fullStars = Math.floor(normalizedRating);
  const hasHalfStar = normalizedRating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const sizeClass = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-6 h-6",
  }[size];

  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className={`${sizeClass} fill-primary text-primary`} />
      ))}
      {hasHalfStar && (
        <StarHalf className={`${sizeClass} fill-primary text-primary`} />
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className={`${sizeClass} text-muted-foreground/30`} />
      ))}
      <span className="ml-2 text-sm font-medium text-muted-foreground">
        {normalizedRating.toFixed(1)}
      </span>
    </div>
  );
}
