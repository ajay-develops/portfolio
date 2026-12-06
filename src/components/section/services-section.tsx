import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { SectionHeading } from "./section-heading";

const BLUR_FADE_DELAY = 0.04;

export default function ServicesSection() {
  const { hourlyRateUsd, note } = DATA.pricing;
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <SectionHeading
        pill="Services"
        title="What I can build for you"
        subtitle="One developer for the whole product: backend, web, mobile, payments and launch."
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DATA.services.map((service, id) => (
          <BlurFade
            key={service.title}
            delay={BLUR_FADE_DELAY * 2 + id * 0.05}
            className="h-full"
          >
            <div className="flex h-full flex-col gap-3 rounded-xl border border-border p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-muted">
                  <service.icon className="size-4" aria-hidden />
                </span>
                <h3 className="font-semibold">{service.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-1">
                {service.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </BlurFade>
        ))}
        <BlurFade
          delay={BLUR_FADE_DELAY * 2 + DATA.services.length * 0.05}
          className="h-full"
        >
          <div className="flex h-full flex-col justify-center gap-2 rounded-xl border border-border bg-muted/40 p-5">
            <p className="text-sm text-muted-foreground">Rates start at</p>
            <p className="text-3xl font-semibold tracking-tight">
              ${hourlyRateUsd}
              <span className="text-base font-normal text-muted-foreground">
                {" "}
                / hour
              </span>
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {note}
            </p>
          </div>
        </BlurFade>
      </div>
    </div>
  );
}
