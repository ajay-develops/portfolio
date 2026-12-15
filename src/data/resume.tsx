import { Icons } from "@/components/icons";
import {
  BotIcon,
  BriefcaseIcon,
  ContactIcon,
  CreditCardIcon,
  FilePenLineIcon,
  FlameIcon,
  GlobeIcon,
  HomeIcon,
  KeyRoundIcon,
  LayoutTemplateIcon,
  MegaphoneIcon,
  NotebookIcon,
  SmartphoneIcon,
  WorkflowIcon,
} from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import {
  Azure,
  Chrome,
  GoogleCloud,
  GraphQL,
  Kubernetes,
  MongoDB,
  Redis,
  TailwindCSS,
} from "developer-icons";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { PayloadCMS } from "@/components/ui/svgs/payloadcms";
import { PrismicIO } from "@/components/ui/svgs/prismic.io";
import { ExpressJS } from "@/components/ui/svgs/expressjs";
import { Vercel } from "@/components/ui/svgs/vercel";
import { AWS } from "@/components/ui/svgs/aws";
import { Expo } from "@/components/ui/svgs/expo";
import { Stripe } from "@/components/ui/svgs/stripe";

export type Testimonial = {
  /** Copied word for word from the source; never edit or invent. */
  quote: string;
  name: string;
  role?: string;
  company?: string;
  avatarUrl?: string;
  /** The project the review was left on. */
  project?: string;
  /** Star rating out of 5. */
  rating?: number;
  date?: string;
  /** Where the review can be verified, e.g. a Freelancer.com profile. */
  source?: { label: string; href: string };
};

export const DATA = {
  name: "Ajay Kumar",
  initials: "AK",
  /** Brand name, matching the domain. */
  brand: "Ajay Develops",
  url: "https://ajaydevelops.in",
  /** Google Analytics 4 measurement ID (public, it appears in the page source). */
  gaMeasurementId: "G-PBR7MJBEDY",
  role: "Senior Software Engineer",
  /** Browser tab, search result and link preview title: the role, plus what clients search for. */
  seoTitle: "Ajay Kumar — Senior Software Engineer, Web & Mobile Apps",
  location: "Chandigarh, IN",
  locationLink: "https://maps.app.goo.gl/HcqYAkLxNMNQoWHP8",
  description:
    "I build web and mobile apps for startups and growing businesses — from first idea to live on the web, App Store and Play Store.",
  summary:
    "I'm a Senior Software Engineer at SpotX CMS with nearly five years of experience building production software. Before that I built web and mobile products at product companies, agencies and as a freelancer: healthcare analytics, payments, marketplaces and e-commerce. I take products end to end: backend, web app, mobile app, payments and deployment. Recent work includes [Barbo](https://barbo.in), a salon booking platform in 12 Indian languages, and Tailorix, a tailoring marketplace with 3,000 tailors and 10,000 orders.",
  availability: {
    open: true,
    note: "Available for new projects",
  },
  cta: {
    bookingUrl: "https://cal.com/ajay-wywezx/30min",
    whatsappUrl:
      "https://wa.me/918696260393?text=Hi%20Ajay%2C%20I%20saw%20your%20portfolio%20and%20have%20a%20project%20in%20mind.",
  },
  services: [
    {
      title: "MVPs & SaaS web apps",
      description:
        "Turn an idea into a working product: auth, dashboards, roles, subscriptions and an admin panel, built to grow past launch.",
      stack: ["Next.js", "Node.js", "Postgres", "MongoDB"],
      icon: GlobeIcon,
    },
    {
      title: "Mobile apps",
      description:
        "Cross-platform iOS and Android apps with React Native and Expo, shipped to the App Store and Play Store.",
      stack: ["React Native", "Expo", "Firebase"],
      icon: SmartphoneIcon,
    },
    {
      title: "Payments & subscriptions",
      description:
        "Stripe and Razorpay checkouts, tiered plans, paywalls, refunds and reconciliation, for international and Indian customers.",
      stack: ["Stripe", "Razorpay"],
      icon: CreditCardIcon,
    },
    {
      title: "Marketing sites with a CMS",
      description:
        "Fast landing pages and company sites your team can edit themselves, without calling a developer for every change.",
      stack: ["Next.js", "Payload", "Prismic", "Sanity", "Webflow"],
      icon: LayoutTemplateIcon,
    },
    {
      title: "Automation & AI features",
      description:
        "CRM and WhatsApp automations, lead pipelines, and AI features like transcription and content generation inside your product.",
      stack: ["n8n", "GoHighLevel", "WhatsApp", "Gemini", "Vercel AI SDK"],
      icon: BotIcon,
    },
  ],
  pricing: {
    hourlyRateUsd: 25,
    note: "Fixed-price quotes available for well-defined projects. Monthly retainers for ongoing work.",
  },
  process: [
    {
      title: "Discovery call",
      description:
        "A free 30-minute call to understand your goals, users and deadline.",
    },
    {
      title: "Proposal",
      description:
        "A written scope with milestones, timeline and cost, so there are no surprises.",
    },
    {
      title: "Build with weekly demos",
      description:
        "You see working software every week and can change direction early.",
    },
    {
      title: "Launch & support",
      description:
        "Deployment, app store submission and handover, with support after launch.",
    },
  ],
  // Answers must stay true to services, pricing and process above; also published as FAQPage JSON-LD.
  faq: [
    {
      question: "How much does it cost to hire you?",
      answer:
        "Rates start at $25 an hour. For a well-defined project I can give you a fixed-price quote, and for ongoing work we can agree a monthly retainer.",
    },
    {
      question: "How long will my project take?",
      answer:
        "It depends on the scope. After a free 30-minute call, you get a written proposal with milestones, a timeline and the cost before any work starts. During the build, you see working software every week.",
    },
    {
      question: "Can you build both the web app and the mobile app?",
      answer:
        "Yes. I build the backend, the web app and the iOS and Android apps, so you deal with one developer for the whole product. Mobile apps are built with React Native and Expo, and I handle App Store and Play Store submission.",
    },
    {
      question: "Can you add payments or subscriptions to my product?",
      answer:
        "Yes. I set up Stripe for international customers and Razorpay for Indian customers, including tiered plans, paywalls, refunds and reconciliation.",
    },
    {
      question: "What technologies do you use?",
      answer:
        "Mostly Next.js, React and TypeScript for the web, React Native and Expo for mobile, and Node.js with Postgres or MongoDB for the backend. For sites your team edits, I use a CMS such as Payload, Prismic or Sanity.",
    },
    {
      question: "Where are you based, and do you work with clients abroad?",
      answer:
        "I'm based in Chandigarh, India, and work remotely with clients worldwide. Past work includes apps for WebFactory.Digital in Málaga, Spain.",
    },
    {
      question: "What happens after launch?",
      answer:
        "I deploy the product, submit the apps to the stores, hand everything over and support you after launch. If you need regular changes, a monthly retainer covers them.",
    },
  ],
  testimonialsSummary: {
    text: "4 verified reviews from 2 clients on Freelancer.com, all 5.0 ★",
    href: "https://www.freelancer.com/u/indianwebdev",
  },
  testimonials: [
    {
      quote:
        "Great working with Ajay! I appreciate the effort, dedication, and attention to detail that went into the development. I'm impressed with the overall work. Thank you for delivering this project successfully. Keep up the excellent work!",
      name: "ziens1",
      project: "Development of Zema Language Learning App",
      rating: 5,
      date: "Dec 2026",
      source: {
        label: "Verified review on Freelancer.com",
        href: "https://www.freelancer.com/projects/javascript/Development-Zema-Language-Learning-App",
      },
    },
    {
      quote:
        "Outstanding work! Built a rock-solid, perfectly structured n8n pipeline ahead of schedule. Error handling and CRM sync worked flawlessly out of the box, and the documentation made handover effortless. Fast communication and top-tier expertise—highly recommended!",
      name: "ziens1",
      project: "n8n lead pipeline",
      rating: 5,
      date: "Oct 2026",
      source: {
        label: "Verified review on Freelancer.com",
        href: "https://www.freelancer.com/projects/javascript/lead-pipeline",
      },
    },
    {
      quote:
        "Ajay exceeded my expectations! He built a reliable n8n automation workflow for AI-powered purchase order processing, automated order splitting, & real-time database updates. His attention to detail stood out, especially the Slack alerts for low-confidence AI results to prevent data errors. He delivered on time, communicated effectively, and provided clear video documentation. If you need a skilled automation engineer who understands AI, integrations, & real-world challenges, I highly recommend Ajay!",
      name: "ziens1",
      project:
        "Automated Purchase Order Processing & Supplier Tracking Pipeline (n8n + AI)",
      rating: 5,
      date: "Oct 2026",
      source: {
        label: "Verified review on Freelancer.com",
        href: "https://www.freelancer.com/projects/javascript/Automated-Purchase-Order-Processing",
      },
    },
    {
      quote: "Super happy with Ajay!",
      name: "alamoslocalmanu",
      project: "Google Chrome Extension",
      rating: 5,
      date: "Jul 2023",
      source: {
        label: "Verified review on Freelancer.com",
        href: "https://www.freelancer.com/projects/google-chrome/Google-Chrome-Extension-36924160",
      },
    },
  ] as Testimonial[],
  /** Full-size PNG, used by Open Graph images and JSON-LD (the OG renderer can't read WebP). */
  avatarUrl: "/my-profile.png",
  /** 320px WebP shown in the hero. Regenerate with: cwebp -q 82 -resize 320 320 public/my-profile.png -o public/my-profile.webp */
  heroAvatarUrl: "/my-profile.webp",
  skillGroups: ["Frontend", "Mobile", "Backend & data", "Cloud, payments & CMS"],
  skills: [
    { name: "React", icon: ReactLight, group: "Frontend" },
    { name: "Next.js", icon: NextjsIconDark, group: "Frontend" },
    { name: "Typescript", icon: Typescript, group: "Frontend" },
    { name: "Tailwind CSS", icon: TailwindCSS, group: "Frontend" },
    { name: "Chrome extensions", icon: Chrome, group: "Frontend" },
    { name: "React Native", icon: ReactLight, group: "Mobile" },
    { name: "Expo", icon: Expo, group: "Mobile" },
    { name: "Firebase", icon: FlameIcon, group: "Mobile" },
    { name: "Node.js", icon: Nodejs, group: "Backend & data" },
    { name: "Express.js", icon: ExpressJS, group: "Backend & data" },
    { name: "GraphQL", icon: GraphQL, group: "Backend & data" },
    { name: "Postgres", icon: Postgresql, group: "Backend & data" },
    { name: "MongoDB", icon: MongoDB, group: "Backend & data" },
    { name: "Redis", icon: Redis, group: "Backend & data" },
    { name: "n8n", icon: WorkflowIcon, group: "Backend & data" },
    { name: "Stripe", icon: Stripe, group: "Cloud, payments & CMS" },
    { name: "Razorpay", icon: CreditCardIcon, group: "Cloud, payments & CMS" },
    { name: "Payload CMS", icon: PayloadCMS, group: "Cloud, payments & CMS" },
    { name: "Prismic CMS", icon: PrismicIO, group: "Cloud, payments & CMS" },
    { name: "Sanity", icon: FilePenLineIcon, group: "Cloud, payments & CMS" },
    { name: "HubSpot", icon: ContactIcon, group: "Cloud, payments & CMS" },
    { name: "GoHighLevel", icon: MegaphoneIcon, group: "Cloud, payments & CMS" },
    { name: "Docker", icon: Docker, group: "Cloud, payments & CMS" },
    { name: "Kubernetes", icon: Kubernetes, group: "Cloud, payments & CMS" },
    { name: "AWS", icon: AWS, group: "Cloud, payments & CMS" },
    { name: "Azure", icon: Azure, group: "Cloud, payments & CMS" },
    { name: "Google Cloud", icon: GoogleCloud, group: "Cloud, payments & CMS" },
    { name: "Vercel", icon: Vercel, group: "Cloud, payments & CMS" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/work", icon: BriefcaseIcon, label: "Case studies" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "ajaydevelops38@gmail.com",
    // Link straight to each profile: link shorteners block crawlers, which breaks `sameAs` in the JSON-LD.
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ajay-develops",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ajay-develops",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/ajay_develops",
        icon: Icons.x,

        navbar: true,
      },
      YouTube: {
        name: "YouTube",
        url: "https://www.youtube.com/@AjayDevelops",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:ajaydevelops38@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  // Source of truth: Ajay's LinkedIn experience (Dec 2026). Keep titles, company
  // names, dates and locations exactly as there. Leave `description` empty for
  // roles LinkedIn has no description for; don't invent responsibilities.
  work: [
    {
      company: "SpotX CMS",
      href: "https://spotx.in",
      badges: [],
      type: "Full-time · On-site",
      location: "Mohali district, India",
      title: "Senior Software Engineer",
      // The X mark from spotx.in's favicon.svg (SpotX website repo, public/favicon.svg).
      logoUrl: "/spotx.svg",
      // Logo is a bare symbol: drawn on `background`; `zoom` makes up for empty space in the image.
      logoMark: { background: "#0a0a0a", zoom: 1 },
      start: "Oct 2026",
      end: "Present",
      description: "",
    },
    {
      company: "Tailorix",
      href: "https://tailorix.in",
      badges: [],
      type: "Full-time · Remote",
      location: "Panchkula, Haryana, India",
      title: "Software Developer",
      logoUrl: "/tailorix.webp",
      start: "Aug 2025",
      end: "Sep 2026",
      description: `Built and shipped two production platforms end to end: backend, web, and mobile apps.

**Tailorix**, an on-demand tailoring marketplace · *Node.js, Express, MongoDB, React, React Native, Firebase, Razorpay* · [case study](/work/tailorix)

Connects customers with local tailors on web, iOS and Android, from booking to doorstep pickup and delivery.

- Booking engine covering the full order lifecycle (pending → accepted → in progress → completed → delivered), with per-item measurements, pickup/delivery scheduling and rush-order pricing
- Tailor marketplace with location-based discovery, favorites and time-limited offers
- Digital measurement book that stores each customer's measurements per tailor for accurate repeat orders
- Tiered SaaS subscriptions for tailors (Home Starter / Shop Growth / Boutique Pro) with Razorpay recurring billing, unlocking a digital order register and an in-app fabric store
- Razorpay payments with transaction, refund and reconciliation tracking
- Auth via email/password, phone OTP, Google OAuth and MPIN quick login
- Firebase push notifications and in-app support chat
- Admin panel with analytics, Excel exports and content management (blog, careers, inquiries)

**Result:** 3,000 tailors (2,500 paying), 10,000 orders across 4 cities and 15,000 app installs.

**Barbo**, a local salon discovery and booking platform · *Node.js, Express, MongoDB, React, Expo/React Native, Razorpay* · [case study](/work/barbo)

- Passwordless OTP login using the mobile number as identity, with dual roles so one number can be both customer and salon owner
- Fixed a legacy data problem by unifying identity lookups across 9+ inconsistent field names
- Tiered subscription paywall for salon owners (₹199 / ₹499 / ₹999 via Razorpay) gating dashboard access and bookings
- Marketing attribution engine tracking Instagram, WhatsApp, Google and Facebook referral sources for the growth dashboard
- Kept already-published Android APKs working through API changes using versioned legacy route aliases

**Result:** live at [barbo.in](https://barbo.in), with 20 salons (10 paying), 100 bookings and support for 12 Indian languages.`,
    },
    {
      company: "WebFactory.Digital",
      href: "https://webfactory.digital",
      badges: [],
      type: "Freelance · Remote",
      location: "Málaga, Andalusia, Spain",
      title: "Software Developer",
      logoUrl: "/webfactory.png",
      start: "Feb 2025",
      end: "Jul 2025",
      description: `**Gastro Genius Challenge** (live on App Store and Google Play): a gamified gastroenterology quiz app for medical professionals. Full-stack build.

- Backend/API (*Payload CMS 3, Next.js 15, MongoDB, Vercel*): REST and GraphQL APIs for solo quizzes with anti-repeat question delivery; 1-vs-1 async duels with automatic scoring; hearts/jokers game economy with regenerating lives; daily fortune wheel and rewarded-video rewards; leaderboards; rank tiers (Student → GastroGenius); cohort-based course/batch enrollment for institutional content; GoHighLevel CRM sync; broadcast email tooling; admin content-management console
- Mobile app (*Expo/React Native*): registration, login and password reset; solo and head-to-head gameplay; opponent search and invites; answer/reference result views; notifications; profile and settings; leaderboards; hearts/jokers UI; fortune wheel; rewarded-video caching; image upload; deep linking and native sharing; haptics; native iOS/Android UI polish

**Tigrinya Learning App**, a language learning app that teaches the Ge'ez script ("Fidel") used to write Tigrinya through a 32-lesson curriculum of letter tracing, flashcards, word games and daily puzzles. Built as three coordinated pieces:

- Expo/React Native app with stroke-by-stroke checking of traced letters, offline-first SQLite progress sync, and XP/streak/badge gamification
- Next.js + Payload CMS backend with REST/GraphQL APIs, an admin panel and a parent web dashboard
- Next.js marketing site

**Oboe Orders Automation (n8n)**: web portal for an AI-driven purchase-order automation pipeline for a Spanish distribution business · *Next.js 16, MongoDB, n8n, GoHighLevel*

- PDF order intake → editable review screen for AI-extracted orders → per-supplier confirmation pages with document upload → final side-by-side PDF comparison for client approval
- Webhook-driven state machine spanning MongoDB, GoHighLevel and n8n

**Medical Marketing Website**: bilingual (English/Spanish) website and content platform for a healthcare marketing agency · *Next.js, Prismic CMS, TypeScript*

- CMS-composed campaign landing pages, paginated healthcare-marketing blog, video testimonials, GoHighLevel lead-gen forms, full SEO/locale handling
- Led the App Router/TypeScript rebuild and contributed to the original production site`,
    },
    {
      company: "SCALE Healthcare",
      href: "https://www.scale-healthcare.com",
      badges: [],
      type: "Full-time · On-site",
      location: "Mohali district, India",
      title: "Full Stack Developer",
      logoUrl: "/scale-healthcare.svg",
      // Logo is a bare symbol: drawn on `background`; `zoom` makes up for empty space in the image.
      logoMark: { background: "#ffffff", zoom: 1 },
      start: "Mar 2024",
      end: "Feb 2025",
      description: `**SCALE Healthcare RCM Analytics Portal** · [case study](/work/scale-analytics)

- Built the frontend and backend of a revenue-cycle-management analytics portal
- Embedded Microsoft Power BI reports for claims, receivables, denials and productivity tracking across multiple healthcare organizations
- Deployed on Azure; configured Microsoft Entra ID and tenant setup for authentication and access control`,
    },
    {
      company: "A Complete HubSpot Agency (MarkeStac)",
      href: "https://www.markestac.com/",
      badges: [],
      type: "Full-time",
      location: "Chandigarh, India",
      title: "Full Stack Developer",
      logoUrl: "/markestac.png",
      start: "Apr 2023",
      end: "Mar 2024",
      description: "",
    },
    {
      company: "SpiceGems",
      href: "https://spicegems.com/",
      badges: [],
      type: "Full-time",
      location: "Kota, Rajasthan, India",
      title: "Web Developer Trainee",
      logoUrl: "/spicetech.png",
      // Logo is a bare symbol: drawn on `background`; `zoom` makes up for empty space in the image.
      logoMark: { background: "#ffffff", zoom: 1.3 },
      start: "May 2022",
      end: "Apr 2023",
      description: "",
    },
    {
      company: "Talentelgia Technologies Pvt Ltd",
      href: "https://talentelgia.com/",
      badges: [],
      type: "Full-time",
      location: "Punjab, India",
      title: "Software Intern",
      logoUrl: "/talentelgia.webp",
      // Logo is a bare symbol: drawn on `background`; `zoom` makes up for empty space in the image.
      logoMark: { background: "#ffffff", zoom: 1.4 },
      start: "Feb 2022",
      end: "Apr 2022",
      description: "",
    },
  ],
  education: [
    {
      school: "Modi Institute of Technology, Kota, RJ, IN",
      href: "https://mitkota.com",
      degree: "Bachelor's Degree of Computer Science Engineering (CSE)",
      logoUrl: "/mit.webp",
      start: "2018",
      end: "2022",
    },
  ],
  // Copied from Ajay's LinkedIn licenses & certifications (Dec 2026). `expired` is shown on the page.
  certifications: [
    {
      name: "Sanity Certified Content Operator",
      issuer: "Sanity",
      date: "Aug 2025",
      // No link: the credential page on sanity.io returned 404 in Dec 2026.
    },
    {
      name: "HubSpot CMS for Developers",
      issuer: "HubSpot Academy",
      date: "May 2023",
      expired: "Jun 2024",
      href: "https://app-eu1.hubspot.com/academy/achievements/gchkvvyy/en/1/ajay-kumar/hubspot-cms-for-developers",
    },
    {
      name: "JavaScript (Intermediate)",
      issuer: "HackerRank",
      date: "Dec 2022",
      href: "https://www.hackerrank.com/certificates/d7b67ff3f0de",
    },
    {
      name: "JavaScript (Basic)",
      issuer: "HackerRank",
      date: "Dec 2022",
      href: "https://www.hackerrank.com/certificates/62fe3fd4ce4e",
    },
  ],
  // LinkedIn Learning certificates of completion, shown in a collapsed list.
  courses: [
    {
      name: "Learning ECMAScript 6+ (ES6+)",
      date: "Sep 2022",
      href: "https://www.linkedin.com/learning/certificates/7bb332d70fe6b27506142d7decf1803bd09453245a5f538de95978342117f67b/",
    },
    {
      name: "JavaScript: Async",
      date: "Aug 2022",
      href: "https://www.linkedin.com/learning/certificates/7476e68737525e1940cf2d88f55f899da27b5dbcf0456bebdd2a98fa4a618915/",
    },
    {
      name: "JavaScript on the Go: Async",
      date: "Aug 2022",
      href: "https://www.linkedin.com/learning/certificates/9f5872e822ab400562482acb687ca552400d2e7ab2b92c08cd35a23af9978ada/",
    },
    {
      name: "JavaScript: Client-Side Data Storage",
      date: "Aug 2022",
      href: "https://www.linkedin.com/learning/certificates/b6baa09a9cbc16e48dc001ef700634f21abc89796e1adcbe3baa19bfa28dccce/",
    },
    {
      name: "JavaScript: Closures",
      date: "Jun 2022",
      href: "https://www.linkedin.com/learning/certificates/8445ac72b2c5235ed385f6b13f7917affc864b4840189e1c82e65bd20bc2a73a/",
    },
    {
      name: "Git Essential Training: The Basics",
      date: "Aug 2022",
      href: "https://www.linkedin.com/learning/certificates/14410f60be0a7abd5a55d672c4f2819e08050af26d49735b4e2287ccc3c75fca/",
    },
    {
      name: "Learning Git and GitHub",
      date: "Aug 2022",
      href: "https://www.linkedin.com/learning/certificates/6c788148bda64133495a30df7e712568e875be6d80ef516ad3505fe92b0106c7/",
    },
    {
      name: "Learning GitHub",
      date: "Aug 2022",
      href: "https://www.linkedin.com/learning/certificates/5a2e9fa4525ebb65b93300fe3e056167c13f5b6f8ef78bca0a29722a163c9553/",
    },
    {
      name: "Nano Tips for Developing Magnetic Charisma with Shadé Zahrai",
      date: "Aug 2022",
      href: "https://www.linkedin.com/learning/certificates/357f63f0c85f1aef0e8226f99ff9f4f260d8a5c92f211ebbb00b6465808e69e2/",
    },
    {
      name: "Embracing Unexpected Change",
      date: "Jul 2022",
      href: "https://www.linkedin.com/learning/certificates/19c2747495568c4fb1cfe584f88421cef70860c4bd41db823ebed52c82277091/",
    },
  ],
  // Filter buttons above the projects, in this order. Each project lists one or more ids in `categories`.
  projectCategories: [
    { id: "website", label: "Websites" },
    { id: "web-app", label: "Web apps" },
    { id: "mobile", label: "Mobile apps" },
    { id: "automation", label: "AI & automation" },
    { id: "extension", label: "Browser extensions" },
  ],
  projects: [
    {
      title: "Barbo",
      categories: ["mobile", "web-app"],
      image: "/projects/barbo.webp",
      href: "https://barbo.in",
      caseStudy: "barbo",
      featured: true,
      dates: "2025 - Present",
      active: true,
      outcome: "20 salons on board, half of them paying, in 12 Indian languages.",
      description:
        "Salon discovery and booking platform for India, on web, Android and iOS. Passwordless OTP login where one mobile number works as both customer and salon owner, a tiered subscription paywall on Razorpay, and a marketing attribution engine tracking Instagram, WhatsApp, Google and Facebook referrals.",
      technologies: [
        "Node.js",
        "Express",
        "MongoDB",
        "React",
        "React Native",
        "Expo",
        "Razorpay",
      ],
      links: [
        {
          type: "Website",
          href: "https://barbo.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Tailorix",
      categories: ["mobile", "web-app"],
      image: "/projects/tailorix.webp",
      href: "https://tailorix.in",
      caseStudy: "tailorix",
      featured: true,
      dates: "2025 - Present",
      active: true,
      outcome: "3,000 tailors, 10,000 orders across 4 cities and 15,000 app installs.",
      description:
        "On-demand tailoring marketplace with a booking engine covering the full order lifecycle, a digital measurement book for repeat orders, tiered SaaS subscriptions for tailors, and Razorpay payments with refund and reconciliation tracking.",
      technologies: [
        "Node.js",
        "Express",
        "MongoDB",
        "React",
        "React Native",
        "Firebase",
        "Razorpay",
      ],
      links: [
        {
          type: "Website",
          href: "https://tailorix.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "ZyraSound",
      categories: ["web-app"],
      image: "/projects/zyrasound.webp",
      caseStudy: "zyrasound",
      featured: true,
      href: "https://zyrasound.ajaydevelops.in",
      dates: "2026 - Present",
      active: true,
      description:
        "Built a realtime collaborative music platform where musicians in different countries play together in time. Notes travel between browsers as MIDI over WebRTC data channels rather than as audio, so each peer synthesises everyone's playing locally — a few bytes per note instead of a stream — with a shared musical clock keeping the room in sync. Includes browser-native instruments written as AudioWorklets, loop recording, peer-to-peer voice and video, per-person room invites, and a SoundCloud-style community feed where loops are rendered to audio in the browser and published for anyone to hear.",
      technologies: [
        "TypeScript",
        "Next.js",
        "React",
        "WebRTC",
        "Web Audio API",
        "AudioWorklet",
        "Web MIDI",
        "WebSockets",
        "Clerk",
        "Postgres",
        "Neon",
        "UploadThing",
        "Vercel",
        "Fly.io",
        "Cloudflare TURN",
      ],
      links: [
        {
          type: "Website",
          href: "https://zyrasound.ajaydevelops.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "SpotX Website",
      categories: ["website"],
      image: "/projects/spotx.webp",
      href: "https://spotx.in",
      dates: "Oct 2026 - Present",
      active: true,
      outcome: "Live at spotx.in, with content the marketing team can edit without a developer.",
      description:
        "Marketing website for SpotX, a digital signage and DOOH advertising platform. A static Astro site of more than 35 pages, with page content, pricing, customer quotes and the blog managed in Sanity, draft previews for editors, a lead form, and automated Playwright tests.",
      technologies: [
        "Astro",
        "TypeScript",
        "Preact",
        "Sanity",
        "Playwright",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://spotx.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Spotlight CP67 Walkthrough",
      categories: ["website"],
      image: "/projects/spotlight-cp67.webp",
      href: "https://cp67.itsspotlight.com",
      dates: "Nov 2026",
      active: true,
      outcome: "Lets brands walk through CP67 mall and see its ad screens before they book.",
      description:
        "Scroll-driven walkthrough for It's Spotlight, a DOOH advertising company. Scrolling moves a drone-style shot through the mall frame by frame, forwards and backwards, stopping at each ad screen. Frames are drawn on canvas in versions sized for phones, tablets and wide screens, with still images for visitors who prefer reduced motion.",
      technologies: [
        "TypeScript",
        "GSAP",
        "Canvas",
        "Vite",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://cp67.itsspotlight.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Lighting Site Template",
      categories: ["website"],
      image: "/projects/lighting-site-template.webp",
      href: "https://lighting.ajaydevelops.in",
      dates: "Dec 2026",
      active: true,
      outcome: "A lighting brand gets a full website by rewriting one content file, and its visitors can try the lights in real rooms before they enquire.",
      description:
        "A website template for architectural lighting brands, shown with an invented demo brand. A room lights up as you scroll, a dial switches colour temperature, and a three.js light studio lets visitors place, aim and dim lights in four rooms. Every name, colour and line of copy comes from one checked content file, and enquiries open WhatsApp with the message filled in.",
      technologies: [
        "Astro",
        "TypeScript",
        "three.js",
        "GSAP",
        "Lenis",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://lighting.ajaydevelops.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Brahma Muhurta",
      categories: ["website"],
      image: "/projects/brahma-muhurta.webp",
      href: "https://brahmamuhurta.ajaydevelops.in",
      dates: "Dec 2026",
      active: true,
      outcome: "Scores 100 in all four Lighthouse categories: performance, accessibility, best practices and SEO.",
      description:
        "A calm, scroll-driven site that works out your Brahma Muhurta, the 48-minute window before dawn that yogic tradition sets aside for meditation. It finds the exact time for your location, counts down to it and adds a calendar reminder, while the sky moves from first light to night as you scroll. The result stays on your device, and motion switches off for visitors who prefer it.",
      technologies: ["Astro", "JavaScript", "GSAP", "Vercel"],
      links: [
        {
          type: "Website",
          href: "https://brahmamuhurta.ajaydevelops.in",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ajay-develops/brahmamuhurta",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Chintu",
      categories: ["web-app"],
      image: "/projects/chintu.webp",
      href: "https://chintu.ajaydevelops.in",
      dates: "Sep 2026 - Present",
      active: true,
      outcome: "Friends control the room's smart bulb from an invite link, with no app to download.",
      description:
        "IoT web app that turns a Wipro (Tuya) smart bulb into a group chat. People type a command, hold to talk in English or Hindi, or tap a colour, and every change appears in one shared chat with a name and time. Common commands still work when the AI model is down, changes can be scheduled, and it installs to the home screen like an app.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Tuya Cloud API",
        "Web Speech API",
        "Clerk",
        "Upstash Redis",
        "PWA",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://chintu.ajaydevelops.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      // No link: n8n.ajaydevelops.in was offline in Dec 2026.
      title: "Self-hosted n8n on AWS",
      categories: ["automation"],
      dates: "Aug 2026",
      active: false,
      outcome: "A private automation platform with no monthly SaaS fee.",
      description:
        "Deployed the n8n workflow platform to a Kubernetes cluster on AWS EKS, with Postgres as its database. An nginx ingress controller inside the cluster handles HTTPS with Let's Encrypt certificates that renew automatically.",
      technologies: ["n8n", "AWS EKS", "Kubernetes", "Postgres", "nginx", "Let's Encrypt"],
      links: [],
    },
    {
      title: "Mohali Estates",
      categories: ["website"],
      image: "/projects/mohali-estates.webp",
      href: "https://mohaliestates.com",
      dates: "Sep 2026 - Oct 2026",
      active: true,
      outcome: "Buyers answer a few quick questions first, so each WhatsApp enquiry arrives with the details the broker needs.",
      description:
        "Website and lead qualifier for a real estate brokerage in Mohali. Visitors tap through a short form on what they want, where and how soon, then WhatsApp opens with a ready-written summary while the broker gets an email marking the lead hot, warm or cold. Includes a separate flow for GMADA LOIs and a page for checking the firm's RERA registration.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Zod",
        "Resend",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://mohaliestates.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Qfive",
      categories: ["website"],
      image: "/projects/qfive.webp",
      href: "https://qfive.in",
      dates: "Aug 2026",
      active: true,
      outcome: "One site for the agency's marketing, software and video work, with every enquiry saved and emailed to the team.",
      description:
        "Website for a digital and creative agency in Chandigarh. A fast static Astro site with software case studies, a video reel and client pages. Contact form enquiries are saved to Sanity, where the team sorts them, and emailed through Resend.",
      technologies: [
        "Astro",
        "Sanity",
        "Resend",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://qfive.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      // Client project shown without its brand: no product or client name, logo or links.
      title: "Tigrinya Learning App",
      categories: ["mobile"],
      image: "/projects/tigrinya-learning-app.webp",
      dates: "2026",
      active: true,
      outcome: "Live on the App Store and Google Play, free for families.",
      description:
        "Mobile app that teaches children and adults to read and write Tigrinya. 32 lessons cover 224 letters through guided tracing, picture flashcards, word games and a daily puzzle, all with recorded pronunciation. Progress works offline and syncs to an account, with family profiles, a parent lock, streaks and badges. I also built the backend, the website and an editor where the client updates words, pictures and recordings.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "SQLite",
        "Next.js",
        "Payload CMS",
        "MongoDB",
        "Vercel",
      ],
      links: [],
    },
    {
      title: "Gastro Genius Challenge",
      categories: ["mobile"],
      image: "/projects/gastro-genius.webp",
      href: "https://gastrogeniuschallenge.com",
      dates: "April 2025 - Present",
      active: true,
      description:
        "Developed a cross-platform mobile application and administrative ecosystem for gastroenterology professionals. Engineered interactive, gamified medical quizzes, real-time peer challenges, and competitive leaderboards, managing full-cycle deployment across both major app marketplaces.",
      technologies: [
        "React Native",
        "Expo",
        "Typescript",
        "TailwindCSS",
        "Next.js",
        "Payload CMS",
        "MongoDB",
        "GraphQL",
        "REST API",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://gastrogeniuschallenge.com",
          icon: <Icons.globe className="size-3" />,
        },
        // {
        //   type: "Source",
        //   href: "https://github.com/magicuidesign/magicui",
        //   icon: <Icons.github className="size-3" />,
        // },
      ],
    },
    {
      title: "SubGenAI",
      categories: ["web-app", "automation"],
      image: "/projects/subgenai.webp",
      href: "https://subgenai.ajaydevelops.in",
      dates: "2026 - Present",
      active: true,
      description:
        "Architected a privacy-focused web application that generates timestamped SRT subtitles from video using client-side ffmpeg.wasm audio extraction and Google Gemini AI. Built with a secure BYOK (Bring Your Own Key) architecture using AES-256-GCM encryption, featuring real-time streaming responses, multi-language support, and Clerk authentication.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Clerk",
        "Google Gemini",
        "Vercel AI SDK",
        "ffmpeg.wasm",
        "Upstash Redis",
      ],
      links: [
        {
          type: "Website",
          href: "https://subgenai.ajaydevelops.in",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ajay-develops/sub-gen-ai",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Webpage Showcase",
      categories: ["extension"],
      image: "/projects/webpage-showcase.webp",
      href: "https://chromewebstore.google.com/detail/jfgegogopcpjgmenieojcjnppikopdag?utm_source=item-share-cb",
      dates: "2026",
      active: true,
      description:
        "Built a privacy-first, Manifest V3 Chrome extension that acts as a camera dolly for your browser, providing cinematic, repeatable auto-scroll for product demo recordings. Features a framework-agnostic scroll engine with cubic-easing animation, intelligent section auto-detection, tunable speeds/pauses, sticky-header offset handling, and per-website persistence.",
      technologies: [
        "TypeScript",
        "WXT",
        "Vite",
        "Vitest",
        "Chrome Extensions API",
        "Manifest V3",
        "Open Source",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/ajay-develops/webpage-showcase-chrome-extension",
          icon: <Icons.github className="size-3" />,
        },
        {
          type:"Chrome Web Store",
          href: "https://chromewebstore.google.com/detail/jfgegogopcpjgmenieojcjnppikopdag?utm_source=item-share-cb",
          icon: <Icons.globe className="size-3" />,
        }
      ],
    },
    {
      title: "Logopsi Estudios Ed Tech WebApp",
      categories: ["web-app"],
      image: "/projects/logopsi-estudios.webp",
      // No links: app.logopsiestudios.com was offline in Dec 2026.
      dates: "Jan 2025 - March 2025",
      active: true,
      description:
        "Architected and engineered a comprehensive, full-stack educational platform enabling teachers to assign interactive exercises, track student progress in real-time, and communicate directly via an integrated chat system. Implemented secure user authentication and subscription billing pipelines.",
      technologies: [
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "Shadcn UI",
        "Magic UI",
        "Hero UI",
        "AWS S3",
        "REST API",
        "MongoDB",
        "Stripe",
        "Vercel",
      ],
      links: [],
    },
    {
      title: "NextGenPayment Website & Marketing",
      categories: ["website", "automation"],
      image: "/projects/nextgenpayment.webp",
      href: "https://www.nextgenpayment.eu",
      dates: "June 2025 - July 2025",
      active: true,
      description:
        "Engineered the official web presence for a secure international payment portal utilizing Webflow, developing an optimized CMS architecture to handle regular blog and content updates. Architected and integrated an end-to-end lead management and marketing pipeline using GoHighLevel CRM to automate user onboarding.",
      technologies: ["Webflow", "Webflow CMS", "GoHighLevel CRM"],
      links: [
        {
          type: "Website",
          href: "https://nextgenpayment.eu",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Open-Source WhatsApp CRM Automator",
      categories: ["automation", "extension"],
      image: "/projects/whatsapp-crm.webp",
      href: "https://github.com/ajay-develops/whatsapp-bot.git",
      dates: "July 2023 - August 2023",
      active: false,
      description:
        "Architected and launched an open-source WhatsApp automation ecosystem engineered to seamlessly bridge CRM platforms with real-time messaging. Developed a high-volume Express.js backend utilizing the Baileys library for automated customer workflows, paired with a React.js Chrome extension for rapid, secure device authentication and client onboarding.",
      technologies: [
        "React.js",
        "Chrome Extension API",
        "Express.js",
        "Node.js",
        "Baileys Library",
        "JavaScript",
        "Automation",
        "Open Source",
      ],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ajay-develops/whatsapp-bot.git",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Scale Analytics App",
      categories: ["web-app"],
      image: "/projects/scale-analytics.webp",
      caseStudy: "scale-analytics",
      href: "https://app.scale-analytics.com",
      dates: "Mar 2024 - Jan 2025",
      active: true,
      outcome: "Used by 20 healthcare organisations, each saving 1,000+ hours of reporting a year.",
      description:
        "End-to-end architected, developed, and deployed a secure, enterprise-grade data analytics portal utilized by healthcare organizations to gain insights from their data. Engineered a seamless pipeline integrating a custom full-stack backend with Microsoft PowerBI to display secure, interactive dashboards and real-time complex metrics visualization in the app.",
      technologies: [
        "Next.js",
        "Redux",
        "Express.js",
        "Node.js",
        "MongoDB",
        "Docker",
        "Microsoft PowerBI",
        "Microsoft Entra ID",
        "Azure Cloud",
      ],
      links: [
        {
          type: "Website",
          href: "https://app.scale-analytics.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
  ],
  openSource: [
    {
      name: "Sanity Export",
      description:
        "Command-line tool that clones a public Sanity dataset, images and files included, into your own project without an API token for the source.",
      command: "npx sanity-export",
      icon: FilePenLineIcon,
      links: [
        { label: "npm", href: "https://www.npmjs.com/package/sanity-export" },
        {
          label: "GitHub",
          href: "https://github.com/ajay-develops/export-import-sanity-public-dataset-without-source-project-api-token",
        },
      ],
    },
    {
      name: "Prismic Repository Cloner",
      description:
        "Next.js tool that copies a Prismic repository to another one: images, documents and the links between them, with retries when the API limits requests.",
      icon: LayoutTemplateIcon,
      links: [
        { label: "GitHub", href: "https://github.com/ajay-develops/prismic-repository-cloner" },
        { label: "Video", href: "https://www.youtube.com/watch?v=MXtQtTnjM6I" },
      ],
    },
    {
      name: "copy-env-keys-to-env-example",
      description:
        "Keeps .env.example in step with your .env files. It copies the keys but never the values, and has no dependencies.",
      command: "npx copy-env-keys-to-env-example",
      icon: KeyRoundIcon,
      links: [
        { label: "npm", href: "https://www.npmjs.com/package/copy-env-keys-to-env-example" },
        { label: "GitHub", href: "https://github.com/ajay-develops/copy-env-keys-to-env-example" },
      ],
    },
  ],
} as const;
