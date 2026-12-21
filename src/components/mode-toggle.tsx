"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";

const DURATION = 550;

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Browsers without View Transitions (and visitors who prefer less motion) switch instantly.
    if (!document.startViewTransition || reduceMotion) {
      setTheme(next);
      return;
    }

    // The new theme grows as a circle from the middle of the button until it
    // covers the farthest corner of the screen.
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const root = document.documentElement;
    root.dataset.themeTransition = "";
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
    transition.ready.then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: DURATION,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
    transition.finished.finally(() => {
      delete root.dataset.themeTransition;
    });
  };

  return (
    <Button
      type="button"
      variant="link"
      size="icon"
      aria-label="Switch between light and dark theme"
      className={cn(className)}
      onClick={toggle}
    >
      {/* Shows the theme a click switches to; CSS picks the icon so it's right before JavaScript loads. */}
      <MoonIcon className="h-full w-full dark:hidden" />
      <SunIcon className="hidden h-full w-full dark:block" />
    </Button>
  );
}
