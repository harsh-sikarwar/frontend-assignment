import { Star } from "lucide-react";

interface RatingOverviewProps {
  averageRating: number;
  totalReviews: number;
}

export function RatingOverview({
  averageRating,
  totalReviews,
}: RatingOverviewProps) {
  const fullStars = Math.floor(averageRating);
  const hasHalfStar = averageRating % 1 !== 0;

  return (
    <div className="text-center">
      <div className="text-5xl font-bold text-[#45250C] mb-2">
        {averageRating}
        <span className="text-2xl text-[#d4af71]">/5</span>
      </div>
      <div className="flex items-center justify-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={24}
            className={
              i < fullStars
                ? "fill-[#45250C] text-[#45250C]"
                : hasHalfStar && i === fullStars
                ? "fill-[#45250C] text-[#45250C]"
                : "text-[#e6d5b7]"
            }
          />
        ))}
      </div>
      <p className="text-sm text-[#a56800]">
        Based on {totalReviews} verified reviews
      </p>
    </div>
  );
}
