"use client";

import { useState } from "react";
import { Star, ThumbsUp, ThumbsDown } from "lucide-react";
import type { Review } from "@/lib/review-data";

interface ReviewCardProps {
  review: Review;
  onImageClick: (images: Review["images"], author: string) => void;
}

export function ReviewCard({ review, onImageClick }: ReviewCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [helpfulVotes, setHelpfulVotes] = useState(review.helpfulCount);
  const [unhelpfulVotes, setUnhelpfulVotes] = useState(review.unhelpfulCount);
  const [voted, setVoted] = useState<"helpful" | "unhelpful" | null>(null);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "fill-[#45250C] text-[#45250C]"
            : "text-[#fdf2e3]"
        }`}
      />
    ));
  };

  const renderSlider = (value: number, label: string) => {
    const position = (value / 10) * 100;
    return (
      <div>
        <div className="mb-2 flex justify-between text-xs font-bold uppercase text-[#45250C]  ">
          <span>{label}</span>
          <div className="flex gap-4">
            <span>POOR</span>
            <span>EXCELLENT</span>
          </div>
        </div>
        <div className="relative h-1 bg-gray-300">
          <div
            className="absolute h-1 bg-[#45250C]"
            style={{ width: `${position}%` }}
          />
          <div
            className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#45250C] bg-white"
            style={{ left: `${position}%`, transform: "translate(-50%, -50%)" }}
          />
        </div>
      </div>
    );
  };

  const isExpanded = expanded || review.content.length < 150;

  return (
    <div className="border border-gray-300 bg-white p-6 rounded-lg">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#45250C] text-center text-sm font-bold text-white">
            {review.authorInitial}
          </div>
          <div>
            <p className="text-sm font-bold uppercase text-[#45250C] flex items-center">
              {review.authorName}
              {review.verified && (
                <span className="ml-1 text-xs text-[#6f4829]">✓</span>
              )}
            </p>
            <p className="text-xs text-[#6f4829] uppercase">VERIFIED BUYER</p>
          </div>
        </div>
        <p className="text-xs font-bold text-[#c49267] uppercase">
          {review.timestamp}
        </p>
      </div>

      {/* Rating */}
      <div className="mb-3 flex gap-1">{renderStars(review.rating)}</div>

      {/* Title */}
      <h3 className="mb-3 text-sm font-bold uppercase text-[#45250C]">
        {review.title}
      </h3>

      {/* Content */}
      <p className="mb-3 text-sm text-[#6f4829]">
        {isExpanded ? review.content : `${review.content.substring(0, 150)}...`}
      </p>

      {review.content.length > 150 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mb-4 text-sm font-bold uppercase text-[#45250C] underline hover:no-underline"
        >
          {expanded ? "SHOW LESS" : "READ MORE"}
        </button>
      )}

      {/* Images */}
      {review.images.length > 0 && (
        <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
          {review.images.map((img) => (
            <button
              key={img.id}
              onClick={() => onImageClick(review.images, review.authorName)}
              className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded border border-gray-300 hover:opacity-80"
            >
              <img
                src={img.url || "/placeholder.svg"}
                alt={img.alt}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Rating Sliders */}
      <div className="mb-6 space-y-4 border-t border-gray-200 pt-4">
        {renderSlider(review.qualityRating, "QUALITY")}
        {renderSlider(review.sizingRating, "SIZING")}
        {renderSlider(review.functionalityRating, "FUNCTIONALITY")}
      </div>

      {/* Helpful Votes */}
      <div className="flex items-center gap-4 border-t pt-4 text-xs font-bold uppercase text-gray-700">
        <span>WAS THIS HELPFUL?</span>
        <button
          onClick={() => {
            if (voted !== "helpful") {
              setHelpfulVotes(helpfulVotes + 1);
              if (voted === "unhelpful") {
                setUnhelpfulVotes(unhelpfulVotes - 1);
              }
              setVoted("helpful");
            }
          }}
          className="flex items-center gap-1 hover:text-gray-900"
        >
          <ThumbsUp className="h-4 w-4" />
          {helpfulVotes}
        </button>
        <button
          onClick={() => {
            if (voted !== "unhelpful") {
              setUnhelpfulVotes(unhelpfulVotes + 1);
              if (voted === "helpful") {
                setHelpfulVotes(helpfulVotes - 1);
              }
              setVoted("unhelpful");
            }
          }}
          className="flex items-center gap-1 hover:text-gray-900"
        >
          <ThumbsDown className="h-4 w-4" />
          {unhelpfulVotes}
        </button>
      </div>
    </div>
  );
}
