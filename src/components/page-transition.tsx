"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

/** Size of each block that dissolves away, in CSS pixels. */
const BLOCK = 24;
/** Dot grid drawn on the cover, matching the header: 2px squares, 2px apart. */
const DOT = 2;
const DOT_GAP = 2;
/** How long a single block takes to fade, and the spread of start times, in ms. */
const BLOCK_FADE = 180;
const SPREAD = 420;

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

const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * On every page change, covers the new page with the header's flickering dot
 * grid and dissolves it away block by block, mostly from top to bottom.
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

    const body = getComputedStyle(document.body);
    const background = toRgb(body.backgroundColor);
    const foreground = toRgb(body.color);

    // A tile of dots that flicker, redrawn every few frames like the header.
    const pitch = DOT + DOT_GAP;
    const tile = document.createElement("canvas");
    tile.width = tile.height = BLOCK * 4;
    const tileCtx = tile.getContext("2d")!;
    const drawTile = () => {
      tileCtx.clearRect(0, 0, tile.width, tile.height);
      for (let x = 0; x < tile.width; x += pitch) {
        for (let y = 0; y < tile.height; y += pitch) {
          tileCtx.fillStyle = `rgba(${foreground}, ${Math.random() * 0.3})`;
          tileCtx.fillRect(x, y, DOT, DOT);
        }
      }
    };
    // A pattern copies the tile when it's made, so it's remade after each redraw.
    let dots: CanvasPattern | null = null;
    const flicker = () => {
      drawTile();
      dots = ctx.createPattern(tile, "repeat");
    };
    flicker();

    // Each block starts fading at a random time, biased so the top clears first.
    const cols = Math.ceil(width / BLOCK);
    const rows = Math.ceil(height / BLOCK);
    const starts = new Float32Array(cols * rows);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        starts[row * cols + col] = (0.55 * (row / rows) + 0.45 * Math.random()) * SPREAD;
      }
    }

    let frame = 0;
    let raf = 0;
    let firstTime: number | null = null;

    const draw = (elapsed: number) => {
      ctx.clearRect(0, 0, width, height);
      let remaining = 0;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const progress = (elapsed - starts[row * cols + col]) / BLOCK_FADE;
          if (progress >= 1) continue;
          remaining++;
          const alpha = 1 - easeOut(Math.max(0, progress));
          const x = col * BLOCK;
          const y = row * BLOCK;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = `rgb(${background})`;
          ctx.fillRect(x, y, BLOCK, BLOCK);
          if (dots) {
            ctx.fillStyle = dots;
            ctx.fillRect(x, y, BLOCK, BLOCK);
          }
        }
      }
      ctx.globalAlpha = 1;
      return remaining;
    };

    const step = (time: number) => {
      firstTime ??= time;
      frame++;
      if (frame % 3 === 0) flicker();
      if (draw(time - firstTime) > 0) {
        raf = requestAnimationFrame(step);
      } else {
        canvas.style.display = "none";
      }
    };

    draw(0);
    raf = requestAnimationFrame(step);
    // Background tabs pause animation frames; never leave the page covered.
    const fallback = window.setTimeout(() => {
      cancelAnimationFrame(raf);
      canvas.style.display = "none";
    }, SPREAD + BLOCK_FADE + 600);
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
