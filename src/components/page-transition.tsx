"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

/**
 * The grid, as in Magic UI's Flickering Grid demo: 4px squares, 6px apart,
 * grey, each at a random strength that keeps changing.
 */
const SQUARE = 4;
const GAP = 6;
const COLOR = "107, 114, 128";
const MAX_OPACITY = 0.5;
/** Chance per second that a square picks a new strength. */
const FLICKER_CHANCE = 6;

/** Timings in ms. The background holds, then fades to show the new page. */
const HOLD = 120;
const BACKGROUND_FADE = 300;
/** Each square flickers out at a random time in this window, top rows first. */
const SQUARES_FROM = 220;
const SQUARES_TO = 700;
const SQUARE_FADE = 80;

/** Turns any CSS color (including oklch) into "r, g, b". */
function toRgb(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "0, 0, 0";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `${r}, ${g}, ${b}`;
}

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/**
 * On every page change, fills the screen with a flickering grid of squares,
 * fades the background so the new page shows through, then lets the squares
 * flicker out one by one.
 */
export function PageTransition() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previousPath = useRef(pathname);

  // A layout effect, so the cover is drawn before the new page is first painted.
  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.display = "block";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const background = toRgb(getComputedStyle(document.body).backgroundColor);

    const pitch = SQUARE + GAP;
    const cols = Math.ceil(width / pitch);
    const rows = Math.ceil(height / pitch);
    const strength = new Float32Array(cols * rows);
    const ends = new Float32Array(cols * rows);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        strength[i] = Math.random() * MAX_OPACITY;
        const order = 0.35 * (row / rows) + 0.65 * Math.random();
        ends[i] = SQUARES_FROM + order * (SQUARES_TO - SQUARES_FROM);
      }
    }

    let raf = 0;
    let firstTime: number | null = null;
    let lastTime = 0;

    const draw = (elapsed: number, seconds: number) => {
      ctx.clearRect(0, 0, width, height);

      const backgroundAlpha = 1 - easeInOut(clamp01((elapsed - HOLD) / BACKGROUND_FADE));
      if (backgroundAlpha > 0) {
        ctx.fillStyle = `rgba(${background}, ${backgroundAlpha})`;
        ctx.fillRect(0, 0, width, height);
      }

      let remaining = 0;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          const fade = 1 - clamp01((elapsed - ends[i]) / SQUARE_FADE);
          if (fade <= 0) continue;
          remaining++;
          if (Math.random() < FLICKER_CHANCE * seconds) {
            strength[i] = Math.random() * MAX_OPACITY;
          }
          ctx.fillStyle = `rgba(${COLOR}, ${strength[i] * fade})`;
          ctx.fillRect(col * pitch, row * pitch, SQUARE, SQUARE);
        }
      }
      return remaining > 0 || backgroundAlpha > 0;
    };

    const step = (time: number) => {
      firstTime ??= time;
      const seconds = lastTime ? (time - lastTime) / 1000 : 0;
      lastTime = time;
      if (draw(time - firstTime, seconds)) {
        raf = requestAnimationFrame(step);
      } else {
        canvas.style.display = "none";
      }
    };

    draw(0, 0);
    raf = requestAnimationFrame(step);
    // Background tabs pause animation frames; never leave the page covered.
    const fallback = window.setTimeout(() => {
      cancelAnimationFrame(raf);
      canvas.style.display = "none";
    }, SQUARES_TO + SQUARE_FADE + 600);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
      canvas.style.display = "none";
    };
  }, [pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
      style={{ display: "none", width: "100vw", height: "100vh" }}
    />
  );
}
