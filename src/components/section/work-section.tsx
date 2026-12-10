/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Markdown from "react-markdown";

/**
 * Company logo in a fixed-size circle. Two kinds, so every logo reads at the same size:
 * - "badge": the image has its own coloured background (an app icon); it fills the circle edge to edge.
 * - "mark": a bare symbol; it sits centred on `background` with the same inset for every mark.
 * `zoom` fine-tunes a mark whose image has extra empty space around it.
 */
function LogoImage({
  src,
  alt,
  kind = "badge",
  background = "#ffffff",
  zoom = 1,
}: {
  src: string;
  alt: string;
  kind?: "badge" | "mark";
  background?: string;
  zoom?: number;
}) {
  const [imageError, setImageError] = useState(false);
  const circle =
    "size-8 md:size-10 border rounded-full shadow ring-2 ring-border overflow-hidden flex-none";

  if (!src || imageError) {
    return <div className={cn(circle, "bg-muted")} />;
  }

  if (kind === "badge") {
    return (
      <div className={circle}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="size-full object-cover"
          onError={() => setImageError(true)}
        />
      </div>
    );
  }

  return (
    <div className={cn(circle, "p-1.5 md:p-2")} style={{ backgroundColor: background }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="size-full object-contain"
        style={zoom === 1 ? undefined : { transform: `scale(${zoom})` }}
        onError={() => setImageError(true)}
      />
    </div>
  );
}

export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="w-full grid gap-6">
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <LogoImage
                  src={work.logoUrl}
                  alt={work.company}
                  kind={"logoMark" in work ? "mark" : "badge"}
                  background={"logoMark" in work ? work.logoMark.background : undefined}
                  zoom={"logoMark" in work ? work.logoMark.zoom : undefined}
                />
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <div className="font-semibold leading-none flex items-center gap-2">
                    {work.company}
                    <span className="relative inline-flex items-center w-3.5 h-3.5">
                      <ChevronRight
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                          "translate-x-0 opacity-0",
                          "group-hover:translate-x-1 group-hover:opacity-100",
                          "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                          "opacity-0 rotate-0",
                          "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                        )}
                      />
                    </span>
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">
                    {work.title}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                <span>
                  {work.start} - {work.end ?? "Present"}
                </span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-13 text-xs sm:text-sm prose prose-sm max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert prose-p:my-2 prose-ul:my-2 prose-li:my-1 prose-strong:text-foreground">
            <p className="not-prose text-xs text-muted-foreground mb-2">
              {[work.type, work.location].filter(Boolean).join(" · ")}
            </p>
            {work.description && <Markdown>{work.description}</Markdown>}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

