"use client";

import { ReviewsContainer } from "@/components/reviews-container";
import { use } from "react";

export default function Home() {
  return (
    <>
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
      <ReviewsContainer />
    </>
  );
}
