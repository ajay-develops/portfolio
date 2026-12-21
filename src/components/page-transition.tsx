"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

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
/** How long one square takes to appear or disappear, in ms. */
const SQUARE_FADE = 60;

/** First half, over the current page: squares flicker in, then the background fills in behind them. */
const COVER_SQUARES_TO = 150;
const COVER_BACKGROUND_FROM = 60;
const COVER_BACKGROUND_FADE = 150;
const COVER_DONE = Math.max(
  COVER_SQUARES_TO + SQUARE_FADE,
  COVER_BACKGROUND_FROM + COVER_BACKGROUND_FADE,
);

/** Second half, over the new page: the background fades, then the squares flicker out, top rows first. */
const REVEAL_HOLD = 40;
const REVEAL_BACKGROUND_FADE = 200;
const REVEAL_SQUARES_FROM = 100;
const REVEAL_SQUARES_TO = 420;
const REVEAL_DONE = REVEAL_SQUARES_TO + SQUARE_FADE;

/** If the new page still hasn't shown after this long, uncover anyway. */
const MAX_COVERED = 4000;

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
const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Phase = "idle" | "cover" | "covered" | "reveal";

/** Draws the flickering grid on a full-screen canvas and runs the two halves of the transition. */
class GridTransition {
  phase: Phase = "idle";

  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private raf = 0;
  private timer = 0;
  private start: number | null = null;
  private last = 0;
  private onCovered: (() => void) | null = null;

  private width = 0;
  private height = 0;
  private cols = 0;
  private rows = 0;
  private background = "0, 0, 0";
  private strength = new Float32Array(0);
  private coverAt = new Float32Array(0);
  private revealAt = new Float32Array(0);

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
  }

  /** Covers the current page, then calls `onCovered` (which navigates). */
  cover(onCovered: () => void) {
    this.onCovered = onCovered;
    if (this.phase === "cover" || this.phase === "covered") return;
    this.setup();
    this.phase = "cover";
    this.restart(COVER_DONE + 400, () => this.finishCover());
  }

  /** Uncovers the new page. Starts fully covered if nothing was covering yet. */
  reveal() {
    if (this.phase === "idle") this.setup();
    this.onCovered = null;
    this.phase = "reveal";
    this.draw(0, 0);
    this.restart(REVEAL_DONE + 600, () => this.stop());
  }

  stop() {
    cancelAnimationFrame(this.raf);
    window.clearTimeout(this.timer);
    this.phase = "idle";
    this.onCovered = null;
    this.canvas.style.display = "none";
  }

  private setup() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = width * dpr;
    this.canvas.height = height * dpr;
    this.canvas.style.display = "block";
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.width = width;
    this.height = height;
    this.background = toRgb(getComputedStyle(document.body).backgroundColor);

    const pitch = SQUARE + GAP;
    this.cols = Math.ceil(width / pitch);
    this.rows = Math.ceil(height / pitch);
    const count = this.cols * this.rows;
    this.strength = new Float32Array(count);
    this.coverAt = new Float32Array(count);
    this.revealAt = new Float32Array(count);
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const i = row * this.cols + col;
        this.strength[i] = Math.random() * MAX_OPACITY;
        this.coverAt[i] = Math.random() * COVER_SQUARES_TO;
        const order = 0.35 * (row / this.rows) + 0.65 * Math.random();
        this.revealAt[i] = REVEAL_SQUARES_FROM + order * (REVEAL_SQUARES_TO - REVEAL_SQUARES_FROM);
      }
    }
  }

  /** Restarts the clock and the frame loop, with a timer in case frames stop (hidden tabs pause them). */
  private restart(fallbackAfter: number, fallback: () => void) {
    cancelAnimationFrame(this.raf);
    window.clearTimeout(this.timer);
    this.start = null;
    this.last = 0;
    this.raf = requestAnimationFrame(this.frame);
    this.timer = window.setTimeout(fallback, fallbackAfter);
  }

  private finishCover() {
    if (this.phase !== "cover" && this.phase !== "covered") return;
    this.phase = "covered";
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.reveal(), MAX_COVERED);
    const onCovered = this.onCovered;
    this.onCovered = null;
    onCovered?.();
  }

  private frame = (time: number) => {
    this.start ??= time;
    const elapsed = time - this.start;
    const seconds = this.last ? Math.min(0.1, (time - this.last) / 1000) : 0;
    this.last = time;
    if (!this.draw(elapsed, seconds)) {
      this.stop();
      return;
    }
    this.raf = requestAnimationFrame(this.frame);
    if (this.phase === "cover" && elapsed >= COVER_DONE) this.finishCover();
  };

  /** Draws one frame `elapsed` ms into the current phase. Returns false once the reveal is over. */
  private draw(elapsed: number, seconds: number) {
    const { ctx, phase } = this;
    if (!ctx) return false;
    ctx.clearRect(0, 0, this.width, this.height);

    let backgroundAlpha = 1;
    if (phase === "cover") {
      backgroundAlpha = easeInOut(clamp01((elapsed - COVER_BACKGROUND_FROM) / COVER_BACKGROUND_FADE));
    } else if (phase === "reveal") {
      backgroundAlpha = 1 - easeInOut(clamp01((elapsed - REVEAL_HOLD) / REVEAL_BACKGROUND_FADE));
    }
    if (backgroundAlpha > 0) {
      ctx.fillStyle = `rgba(${this.background}, ${backgroundAlpha})`;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    const pitch = SQUARE + GAP;
    let visible = 0;
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const i = row * this.cols + col;
        let amount = 1;
        if (phase === "cover") amount = clamp01((elapsed - this.coverAt[i]) / SQUARE_FADE);
        else if (phase === "reveal") amount = 1 - clamp01((elapsed - this.revealAt[i]) / SQUARE_FADE);
        if (amount <= 0) continue;
        visible++;
        if (Math.random() < FLICKER_CHANCE * seconds) {
          this.strength[i] = Math.random() * MAX_OPACITY;
        }
        ctx.fillStyle = `rgba(${COLOR}, ${this.strength[i] * amount})`;
        ctx.fillRect(col * pitch, row * pitch, SQUARE, SQUARE);
      }
    }
    return phase !== "reveal" || visible > 0 || backgroundAlpha > 0;
  }
}

/**
 * Page transition based on Magic UI's Flickering Grid. Clicking a link to
 * another page covers the current page with the flickering grid, navigates
 * while covered, then fades the grid away to show the new page. Back and
 * forward, which can't be delayed, play the second half only.
 */
export function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GridTransition | null>(null);
  const previousPath = useRef(pathname);

  // First half: hold back clicks on links to other pages until the grid covers this one.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if ((anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (document.hidden || prefersReducedMotion() || !canvasRef.current) return;

      engineRef.current ??= new GridTransition(canvasRef.current);
      const engine = engineRef.current;
      if (engine.phase === "reveal") return;
      event.preventDefault();
      const href = url.pathname + url.search + url.hash;
      // Start loading the new page now, so it loads while the cover plays.
      router.prefetch(href);
      engine.cover(() => router.push(href));
    };
    // Capture phase, so this runs before next/link handles the click.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => () => engineRef.current?.stop(), []);

  // Second half. A layout effect, so the new page is never painted uncovered.
  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (prefersReducedMotion() || !canvasRef.current) {
      engineRef.current?.stop();
      return;
    }
    engineRef.current ??= new GridTransition(canvasRef.current);
    engineRef.current.reveal();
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
