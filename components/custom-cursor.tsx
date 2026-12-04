"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Full custom cursor for mouse users: the native arrow is hidden (via the
 * `custom-cursor-active` class this component puts on <body>, styled in
 * globals.css) and replaced by a small lime dot that follows the mouse
 * exactly, plus a ring that trails behind it on a spring. The ring grows
 * over links and buttons. Touch devices and reduced-motion visitors keep
 * their normal cursor — the component simply never activates there.
 */
export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      setHovering(
        Boolean(target?.closest("a, button, [role='button'], input, textarea, select, label")),
      );
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-100 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      {/* Trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hovering ? 1.8 : 1, opacity: visible ? 1 : 0 }}
        transition={{ scale: { duration: 0.25 } }}
        className={`absolute top-0 left-0 -mt-4.5 -ml-4.5 size-9 rounded-full border ${
          hovering ? "border-accent bg-accent/10" : "border-accent/50"
        }`}
      />

      {/* Dot */}
      <motion.div
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0 }}
        className="absolute top-0 left-0 -mt-1.25 -ml-1.25 size-2.5 rounded-full bg-accent"
      />
    </div>
  );
}
