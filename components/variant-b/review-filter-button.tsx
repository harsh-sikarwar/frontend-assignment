"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FilterPanelProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  ratings: number[];
  verifiedOnly: boolean;
  repeatedCustomerOnly: boolean;
  withImagesOnly: boolean;
}

export function ReviewFilterButton({ onFilterChange }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    ratings: [],
    verifiedOnly: false,
    repeatedCustomerOnly: false,
    withImagesOnly: false,
  });

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const toggleRating = (rating: number) => {
    const updated = filters.ratings.includes(rating)
      ? filters.ratings.filter((r) => r !== rating)
      : [...filters.ratings, rating];
    handleFilterChange({ ...filters, ratings: updated });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 bg-[#45250C] px-4 py-2 text-sm font-bold text-white uppercase hover:bg-[#45250C]/90"
      >
        ☰ FILTERS
        <ChevronDown className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-80 space-y-4 bg-white p-6 shadow-lg">
          {/* Rating Filter */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase text-[#45250C]">
              RATING
            </h3>
            <div className="flex flex-wrap gap-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  onClick={() => toggleRating(rating)}
                  className={`rounded-full border-2 px-3 py-1 text-xs font-semibold uppercase transition-colors ${
                    filters.ratings.includes(rating)
                      ? "border-[#45250C]  text-[#45250C]"
                      : "border-[#45250C] bg-white text-[#45250C] hover:bg-gray-100"
                  }`}
                >
                  {"★".repeat(rating)}
                </button>
              ))}
            </div>
          </div>

          {/* Verified Customer */}
          <div className="border-t pt-4">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={filters.verifiedOnly}
                onChange={(e) =>
                  handleFilterChange({
                    ...filters,
                    verifiedOnly: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded"
              />
              <span className="text-sm font-semibold uppercase text-[#45250C]">
                Verified Customer
              </span>
            </label>
          </div>

          {/* Repeated Customer */}
          <div>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={filters.repeatedCustomerOnly}
                onChange={(e) =>
                  handleFilterChange({
                    ...filters,
                    repeatedCustomerOnly: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded"
              />
              <span className="text-sm font-semibold uppercase text-[#45250C]">
                Repeated Customer
              </span>
            </label>
          </div>

          {/* With Images */}
          <div>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={filters.withImagesOnly}
                onChange={(e) =>
                  handleFilterChange({
                    ...filters,
                    withImagesOnly: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded"
              />
              <span className="text-sm font-semibold uppercase text-[#45250C]">
                With Images
              </span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
