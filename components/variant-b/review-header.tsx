"use client";

import { Star } from "lucide-react";
import { reviewStats } from "@/lib/review-data";
import Image from "next/image";

export function ReviewHeader() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < Math.floor(rating)
            ? "fill-[#45250C] text-[#45250C]"
            : "text-[#fdf2e3]"
        }`}
      />
    ));
  };

  return (
    <div className="bg-[#e8d5c4] px-8 py-12 rounded-xl">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Rating Summary */}
        <div className="flex items-center gap-6">
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-bold text-[#45250C]">
              {reviewStats.averageRating}
            </span>
          </div>
          <div>
            <div className="flex gap-1">
              {renderStars(reviewStats.averageRating)}
            </div>
            <p className="mt-2 text-sm font-bold text-[#a56800] uppercase">
              BASED ON {reviewStats.totalReviews} REVIEWS
            </p>
          </div>
        </div>

        {/* Recommendation & Distribution */}
        <div>
          <p className="mb-6 text-sm font-bold text-[#a56800] uppercase">
            {reviewStats.recommendationPercentage}% WOULD RECOMMEND THIS PRODUCT
          </p>

          {/* Rating Distribution Chart */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-2 text-xs">
                <span className="w-6 text-right text-[#45250C]">{rating}</span>
                <Star className="h-3.5 w-3.5 fill-[#45250C] text-[#45250C]" />
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full bg-[#45250C]"
                    style={{
                      width: `${
                        (reviewStats.ratingDistribution[
                          rating as keyof typeof reviewStats.ratingDistribution
                        ] /
                          reviewStats.totalReviews) *
                        100
                      }%`,
                    }}
                  />
                </div>
                <span className="w-12 text-[#a56800]">
                  {
                    reviewStats.ratingDistribution[
                      rating as keyof typeof reviewStats.ratingDistribution
                    ]
                  }
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Image Gallery Preview */}
      <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-24 w-24 shrink-0 overflow-hidden rounded bg-gray-300"
          >
            <Image
              width={120}
              height={120}
              src={`/ugi-${i}.jpg` ? `/ugi-${i}.jpg` : "/ugi-2.jpg"}
              alt={`Review image ${i}`}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
