"use client";

import { ArrowUp } from "lucide-react";

export function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="맨 위로 이동"
      className="fixed right-6 bottom-8 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#111111] text-white shadow-lg transition-transform hover:scale-105 active:scale-95 sm:right-10"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
