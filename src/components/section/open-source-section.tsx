import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function OpenSourceSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h2 className="text-xl font-bold">Open-source developer tools</h2>
      </BlurFade>
      <ul className="flex flex-col divide-y divide-border rounded-xl border border-border">
        {DATA.openSource.map((tool) => (
          <li key={tool.name} className="flex items-start gap-3 p-5">
            <span className="flex size-9 flex-none items-center justify-center rounded-lg border border-border bg-muted">
              <tool.icon className="size-4" aria-hidden />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h3 className="font-semibold break-words">{tool.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tool.description}
              </p>
              {"command" in tool && (
                <code className="w-fit max-w-full overflow-x-auto rounded-md bg-muted px-2 py-1 text-xs">
                  {tool.command}
                </code>
              )}
              <div className="flex gap-4">
                {tool.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${tool.name} on ${link.label === "Video" ? "YouTube" : link.label}`}
                    className="py-1 text-xs font-medium underline underline-offset-4 hover:text-muted-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
