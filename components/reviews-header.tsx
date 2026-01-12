"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import type { FilterType } from "./reviews-container";

interface ReviewsHeaderProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export function ReviewsHeader({
  currentFilter,
  onFilterChange,
}: ReviewsHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const filterOptions: { value: FilterType; label: string }[] = [
    { value: "all", label: "All Reviews" },
    { value: "highest-rated", label: "Highest Rated" },
    { value: "trusted-buyers", label: "Trusted Buyers" },
    { value: "repeated-customers", label: "Repeated Customers" },
  ];

  const currentLabel = filterOptions.find(
    (opt) => opt.value === currentFilter
  )?.label;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-end">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-2 border hover:bg-[#45250C] rounded-md text-[#45250C] hover:text-gray-100 border-[#45250C]  transition-colors"
        >
          Filter: {currentLabel}
          <ChevronDown
            size={16}
            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-md shadow-lg z-10 p-1">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onFilterChange(option.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm rounded-lg my-1 transition-colors ${
                  currentFilter === option.value
                    ? "bg-[#45250C] text-gray-200 "
                    : "text-[#45250C] hover:text-gray-200 hover:bg-[#45250C]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
