import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { DATA } from "@/data/resume";
import { ogDefaults } from "@/lib/og-metadata";

const title = "Pay an invoice";
const description = `Invoice payment information for ${DATA.name}.`;
const url = "https://pay.ajaydevelops.in";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: false, follow: true },
  openGraph: { ...ogDefaults, title, description, type: "website", url },
  twitter: { card: "summary_large_image", title, description },
};

export default function PayPage() {
  return (
    <main className="flex min-h-[60dvh] flex-col justify-center gap-8">
      <div className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground">{DATA.name}</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Pay an invoice
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
          To review and pay an invoice, use the secure payment link in the
          invoice email I sent you.
        </p>
      </div>

      <div className="rounded-xl border bg-card p-6">
        <h2 className="font-semibold">Need the invoice resent?</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          If you can&apos;t find the email or have a question about your invoice,
          contact me directly.
        </p>
        <a
          href={`mailto:${DATA.contact.email}?subject=Invoice%20question`}
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          <Mail className="size-4" aria-hidden="true" />
          Email {DATA.name.split(" ")[0]}
        </a>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <Link
          href={DATA.url}
          className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Visit my portfolio <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
        <Link
          href={`${DATA.url}/privacy`}
          className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Privacy policy <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
