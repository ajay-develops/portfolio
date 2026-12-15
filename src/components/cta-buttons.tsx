"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";
import { CalendarIcon, MessageCircleIcon } from "lucide-react";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const base =
  "inline-flex h-10 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function trackCtaClick(action: "book_call" | "whatsapp", location: string) {
  track("cta_click", { action, location });
  // Google Analytics only loads on the live site, once the visitor accepts cookies.
  if ("dataLayer" in window) {
    sendGAEvent("event", "cta_click", { action, location });
  }
}

/**
 * Primary hire-me actions, reused in the hero and the contact section.
 * Clicks are recorded in Vercel Analytics and Google Analytics as `cta_click` with where they happened.
 */
export function CtaButtons({
  location,
  className,
}: {
  location: string;
  className?: string;
}) {
  const bookingUrl =
    DATA.cta.bookingUrl ||
    `mailto:${DATA.contact.email}?subject=Project%20enquiry`;

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaClick("book_call", location)}
        className={cn(base, "bg-primary text-primary-foreground hover:bg-primary/90 shadow")}
      >
        <CalendarIcon className="size-4" aria-hidden />
        Book a free call
      </a>
      <a
        href={DATA.cta.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaClick("whatsapp", location)}
        className={cn(base, "border border-border bg-background hover:bg-accent")}
      >
        <MessageCircleIcon className="size-4" aria-hidden />
        WhatsApp me
      </a>
    </div>
  );
}

export function AvailabilityBadge() {
  if (!DATA.availability.open) return null;
  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      {DATA.availability.note}
    </span>
  );
}
