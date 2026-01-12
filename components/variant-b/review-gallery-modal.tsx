"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Review } from "@/lib/review-data";

interface ReviewGalleryModalProps {
  isOpen: boolean;
  images: Review["images"];
  authorName: string;
  reviews: Review[];
  onClose: () => void;
}

export function ReviewGalleryModal({
  isOpen,
  images,
  authorName,
  reviews,
  onClose,
}: ReviewGalleryModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen) return null;

  const currentImage = images[currentImageIndex];
  const currentReview = reviews.find((r) => r.authorName === authorName);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="flex w-full max-w-6xl gap-6">
        {/* Image Section */}
        <div className="relative flex-1">
          <img
            src={currentImage.url || "/placeholder.svg"}
            alt={currentImage.alt}
            className="h-full max-h-[80vh] w-full object-contain"
          />

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Thumbnail Strip */}
          <div className="mt-4 flex gap-2 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={img.id}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-16 w-16 flex-shrink-0 overflow-hidden rounded border-2 transition-colors ${
                  idx === currentImageIndex
                    ? "border-white"
                    : "border-gray-600 hover:border-gray-400"
                }`}
              >
                <img
                  src={img.url || "/placeholder.svg"}
                  alt={img.alt}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Review Section */}
        {currentReview && (
          <div className="w-96 overflow-y-auto bg-white p-6">
            {/* Header */}
            <div className="mb-4 flex items-center gap-3 border-b pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-center text-xs font-bold text-white">
                {currentReview.authorInitial}
              </div>
              <div>
                <p className="text-sm font-bold uppercase text-gray-900">
                  {currentReview.authorName}
                  {currentReview.verified && (
                    <span className="ml-1 text-xs text-gray-600">✓</span>
                  )}
                </p>
              </div>
            </div>

            {/* Rating */}
            <div className="mb-3 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    i < currentReview.rating
                      ? "text-orange-400"
                      : "text-gray-300"
                  }
                >
                  ★
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="mb-3 text-sm font-bold uppercase text-gray-900">
              {currentReview.title}
            </h3>

            {/* Content */}
            <p className="text-sm text-gray-700">{currentReview.content}</p>

            {/* Timestamp */}
            <p className="mt-4 text-xs font-bold text-gray-600 uppercase">
              {currentReview.timestamp}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
