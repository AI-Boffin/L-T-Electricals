"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top of page"
      className={cn(
        "fixed bottom-6 right-6 z-40 flex size-12 cursor-pointer items-center justify-center rounded-full border border-[#ffd33d]/30 bg-[#ffd33d] text-[var(--brand-navy)] shadow-[0_10px_30px_-10px_rgba(255,211,61,0.9)] transition-all duration-500 ease-out hover:scale-110 hover:bg-[#ffd33d]/90 hover:shadow-[0_12px_35px_-8px_rgba(255,211,61,1)] focus:outline-none focus:ring-2 focus:ring-[#ffd33d] focus:ring-offset-2 focus:ring-offset-[var(--brand-navy)]",
        isVisible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-8 opacity-0 scale-75 pointer-events-none"
      )}
    >
      <ArrowUp className="size-5 stroke-[2.5]" />
    </button>
  );
}
