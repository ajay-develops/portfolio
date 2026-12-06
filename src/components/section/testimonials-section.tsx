/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { SectionHeading } from "./section-heading";

const BLUR_FADE_DELAY = 0.04;

/** Renders nothing until real testimonials are added to DATA.testimonials. */
export default function TestimonialsSection() {
  if (DATA.testimonials.length === 0) return null;

  return (
    <section id="testimonials">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col items-center gap-3">
          <SectionHeading pill="Testimonials" title="What clients say" />
          <a
            href={DATA.testimonialsSummary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {DATA.testimonialsSummary.text}
          </a>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DATA.testimonials.map((t, id) => (
            <BlurFade key={`${t.name}-${id}`} delay={BLUR_FADE_DELAY * 2 + id * 0.05}>
              <figure className="flex h-full flex-col gap-4 rounded-xl border border-border p-5">
                {(t.rating || t.project) && (
                  <div className="flex flex-col gap-1">
                    {t.rating && (
                      <span
                        className="text-amber-500 text-sm tracking-widest"
                        aria-label={`${t.rating} out of 5 stars`}
                      >
                        {"★".repeat(Math.round(t.rating))}
                      </span>
                    )}
                    {t.project && (
                      <span className="text-xs font-medium text-muted-foreground">
                        {t.project}
                      </span>
                    )}
                  </div>
                )}
                <blockquote className="text-sm leading-relaxed text-pretty">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3">
                  {t.avatarUrl && (
                    <img
                      src={t.avatarUrl}
                      alt=""
                      className="size-9 rounded-full border object-cover"
                    />
                  )}
                  <div className="flex flex-col text-xs">
                    <span className="font-semibold text-sm">{t.name}</span>
                    {(t.role || t.company || t.date) && (
                      <span className="text-muted-foreground">
                        {[t.role, t.company, t.date].filter(Boolean).join(" · ")}
                      </span>
                    )}
                    {t.source && (
                      <a
                        href={t.source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground underline underline-offset-2 hover:text-foreground"
                      >
                        {t.source.label}
                      </a>
                    )}
                  </div>
                </figcaption>
              </figure>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
