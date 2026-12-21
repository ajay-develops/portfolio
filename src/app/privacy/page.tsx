import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { ogDefaults } from "@/lib/og-metadata";

const title = "Privacy policy";
const description = `What data ${DATA.brand} (${new URL(DATA.url).hostname}) collects, why, and how to have it deleted.`;
/** Change this whenever the policy changes. */
const lastUpdated = "21 December 2026";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { ...ogDefaults, title, description, type: "website", url: "/privacy" },
  twitter: { card: "summary_large_image", title, description },
};

export default function PrivacyPage() {
  const email = DATA.contact.email;
  const site = new URL(DATA.url).hostname;

  return (
    <main className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated {lastUpdated}
        </p>
      </div>

      <article className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
        <p>
          This policy covers {site} and pay.{site}, run by me, {DATA.name}, an
          independent software developer based in Chandigarh, India. I keep
          data collection to the minimum needed to run the site and reply to
          you. I don&apos;t sell your data, show ads or build profiles of
          visitors.
        </p>

        <h2>What&apos;s collected when you visit</h2>
        <ul>
          <li>
            <strong>Hosting logs.</strong> The site is hosted by Vercel, which
            processes technical details of each request (such as your IP
            address, browser and the page you asked for) to serve the site and
            protect it from abuse.
          </li>
          <li>
            <strong>Vercel Web Analytics.</strong> Counts page views, which pages
            are visited, the referring site, country and device type, and clicks
            on the booking and WhatsApp buttons. It uses no cookies and
            doesn&apos;t identify you or follow you across sites.
          </li>
          <li>
            <strong>Google Analytics, only if you accept.</strong> If you choose
            Accept in the cookie banner, Google Analytics sets cookies (
            <code>_ga</code> and <code>_ga_*</code>) to measure how people find
            and use the site, such as pages viewed, time on the site, approximate
            location and device. If you decline, or never choose, Google
            Analytics doesn&apos;t load and nothing is sent to Google.
            I&apos;ve turned off Google&apos;s optional data sharing, and the
            data isn&apos;t used for advertising.
          </li>
          <li>
            <strong>Images and videos.</strong> Some project images and videos
            are served from UploadThing, which sees the same request details as
            any website you load a file from.
          </li>
        </ul>

        <h2>Cookies and local storage</h2>
        <ul>
          <li>
            <code>cookie_consent</code>: remembers whether you accepted or
            declined Google Analytics, for 6 months. Needed for the banner to
            work.
          </li>
          <li>
            <code>_ga</code>, <code>_ga_*</code>: Google Analytics, only after
            you accept.
          </li>
          <li>
            <code>theme</code> (stored in your browser, not a cookie): remembers
            light or dark mode. It never leaves your device.
          </li>
        </ul>
        <p>
          You can change your choice at any time with the{" "}
          <strong>Cookie settings</strong> link at the bottom of every page.
          Declining after accepting deletes the Google Analytics cookies.
        </p>

        <h2>When you contact me</h2>
        <p>
          If you email me, message me on WhatsApp or book a call through
          Cal.com, I receive what you send: usually your name, contact details
          and what your project is about. I use it only to reply, to discuss and
          deliver work you ask for, and to send invoices. WhatsApp, Cal.com and
          email providers handle your data under their own privacy policies.
        </p>
        <p>
          Invoices are paid through the payment link in the invoice email; the
          payment provider handles your card or bank details, and I never see
          them.
        </p>

        <h2>How long data is kept</h2>
        <p>
          Analytics data is kept only as long as the providers&apos; retention
          settings allow. Messages and project records are kept while we&apos;re
          working together and afterwards as long as tax and accounting rules
          require. I delete anything else on request.
        </p>

        <h2>Your rights</h2>
        <p>
          Wherever you live, you can ask me what data I hold about you, ask me to
          correct or delete it, or withdraw your consent to analytics. Email{" "}
          <a href={`mailto:${email}?subject=Privacy%20request`}>{email}</a> and
          I&apos;ll reply within 30 days. If you&apos;re unhappy with my answer,
          you can complain to your local data protection authority.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes, I&apos;ll update it here and change the date
          at the top.
        </p>
      </article>
    </main>
  );
}
