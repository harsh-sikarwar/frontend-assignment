import { Star, ThumbsUp, ThumbsDown, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  verified: boolean;
  text: string;
  date: string;
  helpful: number;
  unhelpful: number;
  badge?: "trusted_buyer" | "repeated_customer";
}

interface ReviewCardProps {
  review: Review;
}

const badgeLabels = {
  trusted_buyer: "Trusted Buyer",
  repeated_customer: "Repeated Customer",
};

export function ReviewCard({ review }: ReviewCardProps) {
  const fullStars = Math.floor(review.rating);
  const hasHalfStar = review.rating % 1 !== 0;

  return (
    <div className="pb-6 border-b border-[#a56800] last:border-b-0">
      <div className="flex items-start gap-4 mb-3">
        <Avatar className="w-12 h-12">
          <AvatarImage
            src={review.avatar || "/placeholder.svg"}
            alt={review.author}
          />
          <AvatarFallback>{review.author[0]}</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-foreground">{review.author}</h4>
            {review.verified && (
              <div className="flex items-center gap-1 text-green-600">
                <CheckCircle2 size={16} />
                <span className="text-xs font-medium">Verified</span>
              </div>
            )}
            {review.badge && (
              <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                {badgeLabels[review.badge]}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mb-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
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
            <span className="text-xs text-[#a56800]">{review.date}</span>
          </div>

          <p className="text-sm text-foreground mb-3 leading-relaxed">
            {review.text}
          </p>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ThumbsUp size={16} />
              <span>{review.helpful}</span>
            </button>
            <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ThumbsDown size={16} />
              <span>{review.unhelpful}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
