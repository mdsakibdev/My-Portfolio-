"use client";

import { useEffect, useRef } from "react";

type Dot = {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

/**
 * Giant dotted text at the very bottom of the footer (like the Effy Tech
 * site MD saw). The word is drawn once on a hidden canvas and sampled into
 * a grid of lime dots. Dots near the mouse scatter away and spring back to
 * their home position when the mouse moves on. The animation only runs
 * while the footer is on screen, and reduced-motion visitors just get the
 * static dotted word.
 */
export function DotText({ text = "SAKIB" }: { text?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const accent = { r: 163, g: 230, b: 53 }; // lime #A3E635

    let dots: Dot[] = [];
    let raf = 0;
    let running = false;
    let width = 0;
    let height = 0;
    let gap = 7;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = Math.round(width * 0.21);
      if (width === 0) return;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Draw the word on a hidden canvas, sized to fill the width.
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const offCtx = off.getContext("2d");
      if (!offCtx) return;

      let fontSize = height;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      const setFont = () => {
        offCtx.font = `800 ${fontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
      };
      setFont();
      const textWidth = offCtx.measureText(text).width;
      if (textWidth > 0) {
        fontSize = Math.min(fontSize * ((width * 0.94) / textWidth), height * 1.05);
        setFont();
      }
      offCtx.fillStyle = "#fff";
      offCtx.fillText(text, width / 2, height / 2 + fontSize * 0.04);

      // Sample the drawn word into a dot grid.
      gap = Math.max(5, Math.round(width / 210));
      const data = offCtx.getImageData(0, 0, width, height).data;
      dots = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const alpha = data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3];
          if (alpha > 128) {
            dots.push({ homeX: x, homeY: y, x, y, vx: 0, vy: 0 });
          }
        }
      }

      if (reducedMotion) drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.4)`;
      ctx.beginPath();
      for (const dot of dots) {
        ctx.moveTo(dot.homeX + gap * 0.21, dot.homeY);
        ctx.arc(dot.homeX, dot.homeY, gap * 0.21, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const REPEL_RADIUS = 95;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = gap * 0.21;

      // Dim dots in one batch.
      ctx.fillStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.32)`;
      ctx.beginPath();
      const bright: Dot[] = [];

      for (const dot of dots) {
        const dx = dot.x - mouse.x;
        const dy = dot.y - mouse.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < REPEL_RADIUS * REPEL_RADIUS) {
          const dist = Math.sqrt(distSq) || 1;
          const force = (1 - dist / REPEL_RADIUS) * 2.4;
          dot.vx += (dx / dist) * force;
          dot.vy += (dy / dist) * force;
          bright.push(dot);
        }

        // Spring back home + damping.
        dot.vx += (dot.homeX - dot.x) * 0.028;
        dot.vy += (dot.homeY - dot.y) * 0.028;
        dot.vx *= 0.86;
        dot.vy *= 0.86;
        dot.x += dot.vx;
        dot.y += dot.vy;

        if (distSq >= REPEL_RADIUS * REPEL_RADIUS) {
          ctx.moveTo(dot.x + radius, dot.y);
          ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      // Bright, slightly bigger dots near the mouse.
      ctx.fillStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.95)`;
      ctx.beginPath();
      for (const dot of bright) {
        ctx.moveTo(dot.x + radius * 1.6, dot.y);
        ctx.arc(dot.x, dot.y, radius * 1.6, 0, Math.PI * 2);
      }
      ctx.fill();

      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!running && !reducedMotion) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 150);
    };

    build();
    // The display font may load after the first build — rebuild once ready
    // so the dots use the real letter shapes.
    document.fonts?.ready.then(() => build());

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [text]);

  return (
    <div className="overflow-hidden px-2 pt-4 pb-2 select-none" aria-hidden="true">
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
}
