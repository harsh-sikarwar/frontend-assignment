"use client";
import { ReviewsSection } from "@/components/variant-b/review-section";
import { use } from "react";

const Page = () => {
  return (
    <div className="bg-[#e8d5c4] w-full">
      <button
        className="absolute top-2 left-3 border-2 text-sm border-gray-900 px-2 py-3 rounded-xl"
        onClick={() => {
          const currentVariant = window.location.pathname.includes("variant-b")
            ? "B"
            : "A";
          const targetVariant = currentVariant === "A" ? "variant-b" : " ";
          window.location.href = `/${targetVariant}`;
        }}
      >
        {" "}
        Switch
      </button>
      <ReviewsSection />;
    </div>
  );
};

export default Page;
