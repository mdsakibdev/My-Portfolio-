"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";

/**
 * Counts a number up from 0 to `end` the first time it scrolls into view —
 * used for the hero stats (live projects, technologies, training months).
 * Built on the site's Motion library, so it follows the same reduced-motion
 * setting as the Reveal animations.
 */
export function CountUp({ end, duration = 1.4 }: { end: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;

    const controls = animate(value, end, { duration, ease: "easeOut" });

    return () => controls.stop();
  }, [inView, end, duration, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}
