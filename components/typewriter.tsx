"use client";

import { useEffect, useState } from "react";

const roles = [
  "Full-Stack Web Developer",
  "React & Next.js Developer",
  "Node.js Backend Developer",
  "MERN Stack Developer",
];

const TYPE_SPEED = 75;
const DELETE_SPEED = 35;
const PAUSE_AFTER_TYPE = 1700;
const PAUSE_AFTER_DELETE = 350;

/**
 * Typewriter effect for the hero intro: types a role letter by letter,
 * pauses, deletes it, and moves on to the next role — with a blinking
 * lime cursor. Visitors who prefer reduced motion just see the first
 * role, standing still.
 */
export function Typewriter() {
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const stopTimer = window.setTimeout(() => setText(roles[0]), 0);
      return () => window.clearTimeout(stopTimer);
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));

        if (charIndex === current.length) {
          deleting = true;
          timer = window.setTimeout(tick, PAUSE_AFTER_TYPE);
          return;
        }

        timer = window.setTimeout(tick, TYPE_SPEED);
        return;
      }

      charIndex -= 1;
      setText(current.slice(0, charIndex));

      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        timer = window.setTimeout(tick, PAUSE_AFTER_DELETE);
        return;
      }

      timer = window.setTimeout(tick, DELETE_SPEED);
    };

    timer = window.setTimeout(tick, 400);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <span className="font-semibold text-accent">
      <span aria-hidden="true">
        {text}
        <span className="ml-0.5 inline-block h-[1.05em] w-0.5 translate-y-[0.18em] animate-pulse bg-accent" />
      </span>
      <span className="sr-only">Full-Stack Web Developer</span>
    </span>
  );
}
