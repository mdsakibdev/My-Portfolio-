"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface StaggerLiProps {
  children: ReactNode;
  /** Seconds to wait before this item animates in — increasing per item creates the stagger wave. */
  delay?: number;
  className?: string;
}

/**
 * An <li> that fades/slides in once when it scrolls into view. Lives in its
 * own client file (like Reveal) because Motion components cannot be created
 * inside a server component; the server parent just passes a delay number
 * and the already-rendered children.
 */
export function StaggerLi({ children, delay = 0, className }: StaggerLiProps) {
  return (
    <motion.li
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.li>
  );
}
