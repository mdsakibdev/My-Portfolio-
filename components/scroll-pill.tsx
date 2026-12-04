"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

/**
 * Floating scroll pill on the right edge of the page, in the site's own
 * charcoal + lime colors:
 * - an up arrow (back to top) and a down arrow (scroll one screen down)
 * - a progress ring in the middle showing how much of the page has been
 *   scrolled, as a percentage
 * While scrolling it sits fully on screen. Three seconds after scrolling
 * stops it slides halfway off the right edge; the next scroll — or simply
 * touching it with the mouse — brings it fully back.
 */
export function ScrollPill() {
  const [percent, setPercent] = useState(0);
  const [tucked, setTucked] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);

      setTucked(false);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setTucked(true), 3000);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const radius = 15;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      onPointerEnter={() => setTucked(false)}
      className={`fixed top-1/2 right-3 z-50 flex -translate-y-1/2 flex-col items-center gap-1 rounded-full border border-hairline bg-surface/85 py-2 shadow-lg shadow-background/50 backdrop-blur transition-all duration-500 ${
        tucked ? "translate-x-[62%] opacity-80" : "translate-x-0 opacity-100"
      }`}
    >
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-elevated hover:text-accent"
      >
        <ArrowUp className="size-4" aria-hidden="true" />
      </button>

      <div className="relative grid size-10 place-items-center" aria-hidden="true">
        <svg viewBox="0 0 40 40" className="size-10 -rotate-90">
          <circle cx="20" cy="20" r={radius} fill="none" strokeWidth="3" className="stroke-hairline" />
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - percent / 100)}
            className="stroke-accent transition-[stroke-dashoffset] duration-150"
          />
        </svg>
        <span className="absolute text-[0.6rem] font-bold text-foreground">{percent}%</span>
      </div>

      <button
        type="button"
        onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" })}
        aria-label="Scroll down"
        className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-elevated hover:text-accent"
      >
        <ArrowDown className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
