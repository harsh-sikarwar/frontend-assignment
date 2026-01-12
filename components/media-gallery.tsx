"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const galleryImages = ["/ugi-1.jpg", "/ugi-2.jpg", "/ugi-3.jpg", "/ugi-4.jpg"];
export function MediaGallery() {
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("gallery-scroll");
    if (container) {
      const scrollAmount = 240; // image width + gap
      const newPosition =
        direction === "left"
          ? scrollPosition - scrollAmount
          : scrollPosition + scrollAmount;
      container.scrollTo({ left: newPosition, behavior: "smooth" });
      setScrollPosition(newPosition);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => scroll("left")}
        className="p-2 hover:bg-secondary rounded-md transition-colors shrink-0"
      >
        <ChevronLeft size={20} className="text-[#45250C]" />
      </button>

      <div
        id="gallery-scroll"
        className="flex gap-3 overflow-x-auto scrollbar-hide flex-1"
      >
        {galleryImages.map((image, idx) => (
          <div
            key={idx}
            className="shrink-0 w-40 h-40 rounded-xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`Customer photo ${idx + 1}`}
              className="w-full h-full object-cover"
              width={160}
              height={160}
            />
          </div>
        ))}
      </div>

      <button
        onClick={() => scroll("right")}
        className="p-2 hover:bg-secondary rounded-md transition-colors flex-shrink-0"
      >
        <ChevronRight size={20} className="text-[#45250C]" />
      </button>
    </div>
  );
}
