import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ProcessSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h2 className="text-xl font-bold">How we&apos;d work together</h2>
      </BlurFade>
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DATA.process.map((step, id) => (
          <li key={step.title}>
            <BlurFade
              delay={BLUR_FADE_DELAY * 2 + id * 0.05}
              className="flex h-full gap-4 rounded-xl border border-border p-5"
            >
              <span className="font-mono text-sm tabular-nums text-muted-foreground">
                {String(id + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </BlurFade>
          </li>
        ))}
      </ol>
    </div>
  );
}
