/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function getMediaUrl(url?: string) {
  const trimmed = url?.trim();
  return trimmed || undefined;
}

/** Shown when a project has no screenshot or video yet. */
function MediaPlaceholder({ title }: { title: string }) {
  return (
    <div className="flex w-full h-48 items-center justify-center bg-linear-to-br from-muted via-background to-muted">
      <span className="text-3xl font-semibold tracking-tighter text-foreground/80">
        {title}
      </span>
    </div>
  );
}

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-48 bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-48 object-cover"
      crossOrigin="anonymous"
      referrerPolicy="no-referrer"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
  /** One-line business result shown above the description. */
  outcome?: string;
  /** Slug of a case study under /work; when set, the card opens it. */
  caseStudy?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  links,
  className,
  outcome,
  caseStudy,
}: Props) {
  const caseStudyHref = caseStudy ? `/work/${caseStudy}` : undefined;
  const mainHref = caseStudyHref || href || "#";
  const mainIsExternal = !caseStudyHref && mainHref.startsWith("http");
  const mainLinkProps = mainIsExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  const mediaVideo = getMediaUrl(video);
  const mediaImage = getMediaUrl(image);
  const [videoError, setVideoError] = useState(false);
  const showVideo = Boolean(mediaVideo) && !videoError;

  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 cursor-pointer hover:ring-muted transition-all duration-200",
        className,
      )}
    >
      <div className="relative shrink-0">
        <Link href={mainHref} {...mainLinkProps} className="block">
          {showVideo ? (
            <video
              src={mediaVideo}
              poster={mediaImage}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              crossOrigin="anonymous"
              className="w-full h-48 object-cover"
              onError={() => setVideoError(true)}
            />
          ) : mediaImage ? (
            <ProjectImage src={mediaImage} alt={title} />
          ) : (
            <MediaPlaceholder title={title} />
          )}
        </Link>
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-2">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          <Link
            href={mainHref}
            {...mainLinkProps}
            className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            aria-label={caseStudyHref ? `Read the ${title} case study` : `Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        {outcome && (
          <p className="text-sm font-medium leading-snug text-pretty">{outcome}</p>
        )}
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {caseStudyHref && (
          <Link
            href={caseStudyHref}
            className="text-xs font-medium underline underline-offset-4 hover:text-foreground w-fit"
          >
            Read the case study →
          </Link>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
