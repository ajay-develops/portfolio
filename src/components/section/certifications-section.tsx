import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

function CertificateRow({
  name,
  detail,
  date,
  href,
}: {
  name: string;
  detail?: string;
  date: string;
  /** Public credential page; leave out when there isn't a working one. */
  href?: string;
}) {
  const rowClass = "group flex items-center justify-between gap-x-3 py-2";
  const content = (
    <>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-2 text-sm font-semibold">
          {name}
          {href && (
            <ArrowUpRight
              className="size-3.5 flex-none text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden
            />
          )}
        </span>
        {detail && <span className="text-sm text-muted-foreground">{detail}</span>}
      </span>
      <span className="flex-none text-right text-xs tabular-nums text-muted-foreground">
        {date}
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={rowClass}>
          {content}
        </a>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
    </li>
  );
}

export default function CertificationsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h2 className="text-xl font-bold">Certifications</h2>
      </BlurFade>
      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <ul className="flex flex-col gap-1">
          {DATA.certifications.map((item) => (
            <CertificateRow
              key={item.name}
              name={item.name}
              detail={
                "expired" in item
                  ? `${item.issuer} · Expired ${item.expired}`
                  : item.issuer
              }
              date={item.date}
              href={"href" in item ? item.href : undefined}
            />
          ))}
        </ul>
        {/* Native disclosure: the closed list stays in the HTML for crawlers. */}
        <details className="group/courses mt-2 border-t border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium hover:underline [&::-webkit-details-marker]:hidden">
            {DATA.courses.length} LinkedIn Learning certificates
            <ChevronDown
              className="size-4 flex-none text-muted-foreground transition-transform group-open/courses:rotate-180"
              aria-hidden
            />
          </summary>
          <ul className="flex flex-col">
            {DATA.courses.map((item) => (
              <CertificateRow
                key={item.href}
                name={item.name}
                date={item.date}
                href={item.href}
              />
            ))}
          </ul>
        </details>
      </BlurFade>
    </div>
  );
}
