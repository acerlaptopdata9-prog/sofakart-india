import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  className?: string;
}

const sizeMap = {
  sm: "h-3 w-3",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

const textSizeMap = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

export default function RatingStars({
  rating,
  reviewCount,
  size = "md",
  showCount = true,
  className = "",
}: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  const iconClass = sizeMap[size];

  return (
    <div
      className={`flex items-center gap-1.5 ${className}`}
      aria-label={`Rating: ${rating} out of 5`}
    >
      <div className="flex items-center">
        {Array.from({ length: fullStars }, (_, i) => i).map((i) => (
          <Star
            key={`full-${i}`}
            className={`${iconClass} fill-accent text-accent`}
          />
        ))}
        {hasHalfStar && (
          <div className="relative">
            <Star className={`${iconClass} text-muted`} />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star className={`${iconClass} fill-accent text-accent`} />
            </div>
          </div>
        )}
        {Array.from({ length: emptyStars }, (_, i) => i).map((i) => (
          <Star key={`empty-${i}`} className={`${iconClass} text-muted`} />
        ))}
      </div>
      <span
        className={`font-body text-foreground font-medium ${textSizeMap[size]}`}
      >
        {rating.toFixed(1)}
      </span>
      {showCount && reviewCount !== undefined && (
        <span
          className={`font-body text-muted-foreground ${textSizeMap[size]}`}
        >
          ({reviewCount.toLocaleString("en-IN")} reviews)
        </span>
      )}
    </div>
  );
}
