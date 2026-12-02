"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Floating back-to-top button: stays hidden near the top of the page,
 * appears in the bottom-right corner once the visitor has scrolled down,
 * and smoothly scrolls all the way back to the top when clicked.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-50 inline-flex size-11 items-center justify-center rounded-full bg-accent text-background shadow-lg shadow-background/50 transition-transform duration-200 hover:scale-110 active:scale-95 sm:right-6 sm:bottom-6"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
