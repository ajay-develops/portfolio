"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Browsers without View Transitions (and visitors who prefer less motion) switch instantly.
    if (!document.startViewTransition || reduceMotion) {
      setTheme(next);
      return;
    }

    // Crossfades the old theme into the new one; the timing is in globals.css.
    document.documentElement.dataset.themeTransition = "";
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
    transition.finished.finally(() => {
      delete document.documentElement.dataset.themeTransition;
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
      <SunIcon className="h-full w-full" />
      <MoonIcon className="hidden h-full w-full" />
    </Button>
  );
}
