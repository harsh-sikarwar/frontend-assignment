"use client";

import { useState } from "react";
import { RatingOverview } from "./rating-overview";
import { RatingBreakdown } from "./rating-breakdown";
import { ReviewsHeader } from "./reviews-header";
import { MediaGallery } from "./media-gallery";
import { ReviewCard } from "./review-card";

export type FilterType =
  | "all"
  | "highest-rated"
  | "trusted-buyers"
  | "repeated-customers";

const mockReviews = [
  {
    id: "1",
    author: "Cristofer Torff",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    rating: 4.5,
    verified: true,
    text: "Almost complete building my replacement website and very pleased with the result. although the customization is freate the theme's features and custom support have also been great.",
    date: "5-1-2025",
    helpful: 25,
    unhelpful: 1,
    badge: "trusted_buyer" as const,
  },
  {
    id: "2",
    author: "Cris Baptista",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    rating: 4,
    verified: true,
    text: "Really nicely designed theme and quite fast loading. the quickness of page loads you can really appreciateonce you turn off page transition theme options. Custom support was really quick to respond to all my questions and resolve all my issues.",
    date: "11-12-2023",
    helpful: 18,
    unhelpful: 2,
    badge: "repeated_customer" as const,
  },
  {
    id: "3",
    author: "Sarah Mitchell",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    rating: 5,
    verified: true,
    text: "Exceptional quality and amazing customer service! The team went above and beyond to help me customize everything perfectly. Highly recommended to anyone looking for a professional solution.",
    date: "1-8-2025",
    helpful: 42,
    unhelpful: 0,
    badge: "trusted_buyer" as const,
  },
  {
    id: "4",
    author: "James Chen",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    rating: 4,
    verified: true,
    text: "Great product overall. Had a few questions during setup but the support team responded quickly and helped me get everything working smoothly.",
    date: "12-20-2024",
    helpful: 15,
    unhelpful: 1,
    badge: "repeated_customer" as const,
  },
  {
    id: "5",
    author: "Emma Rodriguez",
    avatar:
      "https://images.unsplash.com/photo-1507876466736-7c93cf271cea?w=150&h=150&fit=crop",
    rating: 5,
    verified: true,
    text: "Best investment I've made for my business. The quality, features, and support are all top-notch. Can't imagine working without it now.",
    date: "1-5-2025",
    helpful: 33,
    unhelpful: 0,
  },
];

const ratingData = [
  { stars: 5, count: 2000, percentage: 60 },
  { stars: 4, count: 1000, percentage: 30 },
  { stars: 3, count: 800, percentage: 24 },
  { stars: 2, count: 150, percentage: 5 },
  { stars: 1, count: 50, percentage: 2 },
];

export function ReviewsContainer() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredReviews = mockReviews.filter((review) => {
    if (filter === "all") return true;
    if (filter === "highest-rated") return review.rating >= 4.5;
    if (filter === "trusted-buyers") return review.badge === "trusted_buyer";
    if (filter === "repeated-customers")
      return review.badge === "repeated_customer";
    return true;
  });

  return (
    <div className="w-full max-w-5xl mx-auto my-12">
      <div className="grid py-8 px-12 border-2 border-[#e8d5c4] rounded-xl grid-cols-1 gap-8">
        {/* Rating Overview Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <RatingOverview averageRating={4} totalReviews={65} />
          </div>
          <div className="md:col-span-2">
            <RatingBreakdown data={ratingData} />
          </div>
        </div>

        {/* Media Gallery */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-[#45250C] mb-4">
            Customer Photos & videos
          </h3>
          <MediaGallery />
        </div>

        {/* Divider */}
        <hr className="border-border border-[#e8d5c4]" />

        {/* Action Buttons */}
        <ReviewsHeader currentFilter={filter} onFilterChange={setFilter} />

        {/* Reviews List */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-[#45250C] mb-1">
              {filter === "all"
                ? "All Reviews"
                : filter === "highest-rated"
                ? "Highest Rated"
                : filter === "trusted-buyers"
                ? "Trusted Buyers"
                : "Repeated Customers"}
            </h3>
            <p className="text-sm text-[#a56800]">
              {filteredReviews.length} review
              {filteredReviews.length !== 1 ? "s" : ""}
            </p>
          </div>
          {filteredReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}
