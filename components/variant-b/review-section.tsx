"use client";

import { useState, useMemo } from "react";
import { type Review, mockReviews } from "@/lib/review-data";
import { ReviewHeader } from "./review-header";
import { ReviewCard } from "./review-card";
import { ReviewFilterButton, type FilterState } from "./review-filter-button";
import { ReviewGalleryModal } from "./review-gallery-modal";

type SortBy = "newest" | "highest-rating" | "most-helpful";

export function ReviewsSection() {
  const [filters, setFilters] = useState<FilterState>({
    ratings: [],
    verifiedOnly: false,
    repeatedCustomerOnly: false,
    withImagesOnly: false,
  });

  const [sortBy, setSortBy] = useState<SortBy>("highest-rating");
  const [galleryState, setGalleryState] = useState<{
    isOpen: boolean;
    images: Review["images"];
    authorName: string;
  }>({
    isOpen: false,
    images: [],
    authorName: "",
  });

  // Filter reviews
  const filteredReviews = useMemo(() => {
    return mockReviews.filter((review) => {
      if (
        filters.ratings.length > 0 &&
        !filters.ratings.includes(review.rating)
      ) {
        return false;
      }
      if (filters.verifiedOnly && !review.verified) {
        return false;
      }
      if (filters.repeatedCustomerOnly && !review.isRepeatedCustomer) {
        return false;
      }
      if (filters.withImagesOnly && review.images.length === 0) {
        return false;
      }
      return true;
    });
  }, [filters]);

  // Sort reviews
  const sortedReviews = useMemo(() => {
    const sorted = [...filteredReviews];
    if (sortBy === "highest-rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "most-helpful") {
      sorted.sort((a, b) => b.helpfulCount - a.helpfulCount);
    } else if (sortBy === "newest") {
      // Assuming newer reviews are at the end of the array
      sorted.reverse();
    }
    return sorted;
  }, [filteredReviews, sortBy]);

  return (
    <div className="min-h-screen max-w-7xl mx-auto pt-[100px] p-6 rounded-xl">
      <div>
        <h2 className="mb-16 text-5xl font-serif font-bold uppercase text-center text-[#45250C]">
          What Our Peanut Butter Lovers Say 🥜
        </h2>
      </div>

      <ReviewHeader />

      {/* Reviews Controls */}
      <div className="border-b border-[#d4af71] px-8 py-6 ">
        <div className="mb-4 flex items-center justify-between">
          <ReviewFilterButton onFilterChange={setFilters} />
          <button className="bg-[#45250C] px-4 py-2 text-sm font-bold text-white uppercase hover:bg-[#45250C]/90">
            ✎ WRITE A REVIEW
          </button>
        </div>

        {/* Review Count and Sort */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold uppercase text-[#45250C]">
            {sortedReviews.length} REVIEWS
          </p>
          <div className="flex items-center gap-4">
            <label className="text-sm font-bold uppercase text-[#45250C]">
              SORT:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="bg-white px-3 py-1 text-sm font-semibold uppercase text-[#45250C] outline-none"
            >
              <option value="highest-rating">HIGHEST RATING</option>
              <option value="newest">NEWEST</option>
              <option value="most-helpful">MOST HELPFUL</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="px-8 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onImageClick={(images, authorName) => {
                setGalleryState({
                  isOpen: true,
                  images,
                  authorName,
                });
              }}
            />
          ))}
        </div>

        {sortedReviews.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-gray-700">No reviews match your filters.</p>
          </div>
        )}
      </div>

      {/* Gallery Modal */}
      <ReviewGalleryModal
        isOpen={galleryState.isOpen}
        images={galleryState.images}
        authorName={galleryState.authorName}
        reviews={mockReviews}
        onClose={() => setGalleryState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
