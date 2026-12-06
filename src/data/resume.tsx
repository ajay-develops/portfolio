import { Icons } from "@/components/icons";
import {
  BotIcon,
  BriefcaseIcon,
  CreditCardIcon,
  FlameIcon,
  GlobeIcon,
  HomeIcon,
  LayoutTemplateIcon,
  NotebookIcon,
  SmartphoneIcon,
  WorkflowIcon,
} from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import {
  Azure,
  GoogleCloud,
  GraphQL,
  MongoDB,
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
  url: "https://ajaydevelops.in",
  role: "Full-Stack & Mobile Developer",
  location: "Chandigarh, IN",
  locationLink: "https://maps.app.goo.gl/HcqYAkLxNMNQoWHP8",
  description:
    "I build web and mobile apps for startups and growing businesses — from first idea to live on the web, App Store and Play Store.",
  summary:
    "I'm a full-stack developer working with clients full-time as a freelancer since early 2025. Before that I spent three years building production software at product companies and agencies — healthcare analytics, payments, marketplaces and e-commerce. I take products end to end: backend, web app, mobile app, payments and deployment, so you work with one person who owns the whole thing. Recent work includes [Barbo](https://barbo.in), a salon booking platform serving real salons in 12 Indian languages, and Tailorix, a three-sided tailoring marketplace on web and mobile.",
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
    { name: "React Native", icon: ReactLight, group: "Mobile" },
    { name: "Expo", icon: Expo, group: "Mobile" },
    { name: "Firebase", icon: FlameIcon, group: "Mobile" },
    { name: "Node.js", icon: Nodejs, group: "Backend & data" },
    { name: "Express.js", icon: ExpressJS, group: "Backend & data" },
    { name: "GraphQL", icon: GraphQL, group: "Backend & data" },
    { name: "Postgres", icon: Postgresql, group: "Backend & data" },
    { name: "MongoDB", icon: MongoDB, group: "Backend & data" },
    { name: "n8n", icon: WorkflowIcon, group: "Backend & data" },
    { name: "Stripe", icon: Stripe, group: "Cloud, payments & CMS" },
    { name: "Razorpay", icon: CreditCardIcon, group: "Cloud, payments & CMS" },
    { name: "Payload CMS", icon: PayloadCMS, group: "Cloud, payments & CMS" },
    { name: "Prismic CMS", icon: PrismicIO, group: "Cloud, payments & CMS" },
    { name: "Docker", icon: Docker, group: "Cloud, payments & CMS" },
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
    tel: "+918696260393",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://dub.sh/github-ajay",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://dub.sh/linkedin-ajay",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://dub.sh/twitter-ajay",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://dub.sh/youtube-ajay",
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

  work: [
    {
      company: "Tailorix",
      href: "",
      badges: [],
      location: "Remote",
      title: "Software Developer",
      logoUrl: "/tailorix.png",
      start: "August 2025",
      end: "Present",
      description: `Built and shipped two production platforms end-to-end — backend, web, and mobile apps.

- **Tailorix** — on-demand tailoring marketplace with a full booking engine, SaaS subscriptions and dual payment gateways ([case study](/work/tailorix))
- **Barbo** — salon discovery and booking platform, live at [barbo.in](https://barbo.in) in 12 Indian languages ([case study](/work/barbo))`,
    },
    {
      company: "WebFactory.Digital",
      href: "https://webfactory.digital",
      badges: [],
      location: "Remote",
      title: "Freelance Full Stack Developer",
      logoUrl: "/webfactory.png",
      start: "February 2025",
      end: "July 2025",
      description: `Delivered end-to-end web solutions for clients across healthcare, fintech, and consumer domains.

- Built the [nextgenpayment.eu](https://nextgenpayment.eu) payments website and a medical marketing platform
- Built high-performance marketing and landing pages with [Next.js](https://docs.nextjs.org/), integrated with Prismic CMS and Sanity CMS for independent content management
- Shipped the Gastro Genius Challenge cross-platform mobile app for Android and iOS
- Built the Oboe Automation project to streamline client workflows
- Designed and shipped full-stack platforms for Logopsi and Odda, covering both front-end and back-end
- Created and deployed email marketing templates within GoHighLevel CRM for client outreach campaigns`,
    },
    {
      company: "Scale Healthcare Pvt. Ltd.",
      href: "https://www.scale-healthcare.com",
      badges: [],
      location: "Mohali, Punjab, IN",
      title: "Full Stack Developer",
      logoUrl: "/scale-healthcare.png",
      start: "March 2024",
      end: "February 2025",
      description: `Spearheaded full-cycle development of the RCM (Revenue Cycle Management) web application, [Scale Analytics App](https://app.scale-analytics.com), improving data visibility for admins.

- Designed and maintained scalable backend services with [Node.js](https://nodejs.org/)/[Express.js](https://expressjs.com/) for high availability and fault tolerance
- Managed complex data models and aggregation pipelines in MongoDB to ensure data integrity across user roles
- Integrated [Microsoft PowerBI](https://powerbi.microsoft.com/) reports for real-time decision-making
- Containerized deployments with [Docker](https://www.docker.com/) on [Azure Cloud](https://azure.microsoft.com/en-in/products/cloud-services)`,
    },
    {
      company: "MarkeStac",
      href: "https://www.markestac.com/",
      badges: [],
      location: "Mohali, Punjab, IN",
      title: "Full Stack Developer",
      logoUrl: "/markestac.png",
      start: "April 2023",
      end: "March 2024",
      description: `Engineered custom websites, bespoke themes, and automated workflows for enterprise clients.

- Integrated HubSpot CMS (HubL) and GoHighLevel CRM with backend Serverless Functions for custom automation
- Delivered pixel-perfect, localized frontends with React.js, MaterialUI, and i18next
- Built high-converting custom email templates
- Expanded platform capabilities through third-party API and secure Stripe integrations`,
    },
    {
      company: "SpiceTech IT Solutions, Kota",
      href: "https://spicegems.com/",
      badges: [],
      location: "Kota, IN",
      title: "Junior Software Developer",
      logoUrl: "/spicetech.png",
      start: "July 2022",
      end: "April 2023",
      description: `Developed and optimized custom Shopify extensions and modular theme add-ons.

- Built Shopify add-ons and themes with [Liquid](https://shopify.dev/docs/themes/liquid), JavaScript, and jQuery, focused on cross-browser compatibility
- Optimized frontend performance with GSAP and Framer Motion for smooth animations
- Assisted in developing Android applications with React Native, bridging web and mobile experiences`,
    },
    {
      company: "Talentelgia Technologies",
      href: "https://talentelgia.com/",
      badges: [],
      location: "Mohali, IN",
      title: "Software Intern",
      logoUrl: "/talentelgia.png",
      start: "Feb 2022",
      end: "June 2022",
      description: `Gained hands-on, foundational full-stack development experience within an agile engineering team.

- Built web projects with HTML, CSS, Bootstrap, JavaScript, jQuery, Node.js, Express.js, EJS, and MongoDB
- Built an e-commerce storefront with a React.js front end and an Express.js back end
- Built an online calculator and a browser game inspired by Chrome's dino game
- Used Git/GitHub for version control and ran API testing through Postman`,
    },
  ],
  education: [
    {
      school: "Modi Institute of Technology, Kota, RJ, IN",
      href: "https://mitkota.com",
      degree: "Bachelor's Degree of Computer Science Engineering (CSE)",
      logoUrl: "/mit.png",
      start: "2018",
      end: "2024",
    },
  ],
  projects: [
    {
      title: "Barbo",
      href: "https://barbo.in",
      caseStudy: "barbo",
      featured: true,
      dates: "2025 - Present",
      active: true,
      outcome: "Live at barbo.in, serving real salons and customers in 12 Indian languages.",
      description:
        "Salon discovery and booking platform for India, on web and Android. Passwordless OTP login where one mobile number works as both customer and salon owner, a tiered subscription paywall on Razorpay, and a marketing attribution engine tracking Instagram, WhatsApp, Google and Facebook referrals.",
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
      href: "/work/tailorix",
      caseStudy: "tailorix",
      featured: true,
      dates: "2025 - Present",
      active: true,
      outcome: "Live three-sided marketplace (customers, tailors, admin) across web and mobile.",
      description:
        "On-demand tailoring marketplace with a booking engine covering the full order lifecycle, a digital measurement book for repeat orders, tiered SaaS subscriptions for tailors, and Razorpay + Stripe payments with refund and reconciliation tracking.",
      technologies: [
        "Node.js",
        "Express",
        "MongoDB",
        "React",
        "React Native",
        "Firebase",
        "Razorpay",
        "Stripe",
      ],
      links: [],
    },
    {
      title: "ZyraSound",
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
      video:
        "https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBgi65wFUM1XLGkTonNrzOgAaHYpw5QS6yPceK",
    },
    {
      title: "Gastro Genius Challenge",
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
      image:
        "https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBRULkruqMeA8OxbdIqXY1hg7CDuZa2vPTUL6n",
    },
    {
      title: "SubGenAI",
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
      video:"https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBbGNMxjKjgUAxV0v5liqd9uGHDILR1rP8yMhF"
    },
    {
      title: "Webpage Showcase",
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
      video: "https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBAatSy3Zz7XQ9nZ8MwxB1KkNPUT4RvFVepai5"
    },
    {
      title: "Logopsi Estudios Ed Tech WebApp",
      href: "https://app.logopsiestudios.com",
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
      links: [
        {
          type: "Website",
          href: "https://app.logopsiestudios.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image:
        "https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBi676LkJsse8ntChD1c7bP2VONgfRliZx9BwS",
    },
    {
      title: "NextGenPayment Website & Marketing",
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
      image:
        "https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBcmxNdSQ3pzGFbN9tPDEgi7XYIlm1QwkMZCUH",
      video:
        "https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBESUEnOD77CZBAWTz298VgUFfJmyLeSnrExP1",
    },
    {
      title: "Open-Source WhatsApp CRM Automator",
      href: "https://github.com/ajay-develops/whatsapp-bot.git",
      dates: "July 2024 - August 2024",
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
      video:
        "https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBr4wOVf3Fxjn6asdV5k4K3vJOGwREu9g0cWli",
    },
    {
      title: "Scale Analytics App",
      caseStudy: "scale-analytics",
      href: "https://app.scale-analytics.com",
      dates: "Mar 2024 - Jan 2025",
      active: true,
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
      image:
        "https://iac6kgxxs9.ufs.sh/f/ESSBJHp77CZBj5qrOjpPZWcXAiRwJgVpOLxofjNBUrG75ulk",
    },
  ],
} as const;
