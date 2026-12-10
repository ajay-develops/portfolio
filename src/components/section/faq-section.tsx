import BlurFade from "@/components/magicui/blur-fade";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: DATA.faq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
}).replace(/</g, "\\u003c");

export default function FaqSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h2 className="text-xl font-bold">Common questions</h2>
      </BlurFade>
      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <Accordion type="single" collapsible className="w-full">
          {DATA.faq.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="cursor-pointer gap-4">
                {question}
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform" aria-hidden />
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </BlurFade>
    </div>
  );
}
