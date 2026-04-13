import type {
  ProcessStep,
  ProjectItem,
  ServiceItem,
  SkillBarItem,
  StatItem,
  TestimonialItem,
} from "@/types";

export const PERSON = {
  name: "Md. Abu Sayed",
  shortName: "Abu Sayed",
  title: "Digital Marketing Expert & Shopify Specialist",
  location: "Chatmohar, Pabna, Rajshahi, Bangladesh",
  email: "ursayed497@gmail.com",
  whatsapp: "+8801916685363",
  whatsappLink: "https://wa.me/8801916685363",
  facebook: "https://facebook.com/AfranSayed497",
  linkedin: "https://linkedin.com/in/md-abu-sayed-ab208537a",
  github: "https://github.com/Sayedimran",
  heroDescription:
    "I build high-converting ad campaigns and modern digital experiences that help businesses grow faster, reach more customers, and dominate their market online.",
} as const;

export const TYPEWRITER_ROLES: readonly string[] = [
  "Digital Marketer",
  "Shopify Expert",
  "Meta Ads Specialist",
  "Google Ads Expert",
  "Web Developer",
  "GTM & GA4 Expert",
  "SEO Specialist",
];

export const STATS: StatItem[] = [
  { value: "1+", label: "Years Exp" },
  { value: "10+", label: "Projects" },
  { value: "100%", label: "Focus" },
];

export const TECH_BADGES: readonly string[] = [
  "Meta Ads",
  "Shopify",
  "GTM & GA4",
  "Google Ads",
];

/** Picsum placeholders — replace with /images/hero.png and /images/about.png when ready */
export const IMAGE_URLS = {
  hero: "/images/hero.png",
  about: "/images/abusayed-about.jpg",
  meta:"/images/Meta-ads.jpg",
  google:"/images/Google-Ads.jpg",
  shopify:"/images/Shopify.jpg",
  GA4:"/images/GA4.png",
  website:"/images/website.jpg",
  graphic:"/images/graphics.jpg"

  
} as const;

export const SERVICES: ServiceItem[] = [
  {
    title: "Facebook & Meta Ads",
    icon: "fa-brands fa-meta",
    photo: IMAGE_URLS.meta,
    description:
      "Data-driven Meta campaigns that scale: audience research, creative testing, pixel setup, and retargeting funnels built to lower CPA and lift ROAS.",
    tags: [
      "Campaign Setup",
      "Pixel Tracking",
      "A/B Testing",
      "Retargeting",
    ],
  },
  {
    title: "Google Ads & YouTube",
    icon: "fa-brands fa-google",
    photo: IMAGE_URLS.google,
    description:
      "Search, Display, YouTube, and Performance Max structures aligned to your goals—clean account hygiene, conversion tracking, and ongoing bid optimization.",
    tags: ["Search Ads", "YouTube Ads", "Shopping", "Display"],
  },
  {
    title: "Shopify Development",
    icon: "fa-brands fa-shopify",
    photo: IMAGE_URLS.shopify,
    description:
      "High-converting Shopify stores: theme customization, product pages, checkout UX, apps, speed basics, and CRO-focused layouts for ecommerce growth.",
    tags: ["Theme Setup", "CRO", "Apps", "Checkout"],
  },
  {
    title: "GTM & GA4 Tracking",
    icon: "fa-solid fa-tags",
    photo: IMAGE_URLS.GA4,
    description:
      "End-to-end measurement: Google Tag Manager containers, GA4 events, ecommerce data layers, and QA so leadership sees trustworthy funnel data.",
    tags: ["GTM", "GA4", "Data Layer", "QA"],
  },
  {
    title: "Website Design & SEO",
    icon: "fa-solid fa-globe",
    photo: IMAGE_URLS.website,
    description:
      "Fast, clear sites with on-page SEO, schema where it matters, and content structure that supports both users and search visibility.",
    tags: ["On-Page SEO", "UX", "Speed", "Schema"],
  },
  {
    title: "Graphics Design & Reporting",
    icon: "fa-solid fa-chart-line",
    photo: IMAGE_URLS.graphic,
    description:
      "Executive-ready dashboards and weekly insights: spend, CPA, ROAS, and funnel drop-offs—so every decision is backed by numbers.",
    tags: ["poster Design ", "Thumbnail", "Insights","Dashboard" , "ROAS", "CPA" ],
  },
];

export const SKILLS_MARKETING: SkillBarItem[] = [
  { name: "Facebook & Meta Ads", pct: 90 },
  { name: "Google Ads", pct: 85 },
  { name: "GTM & GA4 Setup", pct: 88 },
  { name: "Facebook Pixel & Events", pct: 90 },
  { name: "Retargeting Strategy", pct: 85 },
  { name: "SEO Optimization", pct: 75 },
];

export const SKILLS_DEV: SkillBarItem[] = [
  { name: "Shopify Development", pct: 88 },
  { name: "WordPress / Web Design", pct: 82 },
  { name: "Canva & Graphic Design", pct: 80 },
  { name: "Ad Creative Design", pct: 82 },
  { name: "HTML & CSS", pct: 75 },
  { name: "Performance Reporting", pct: 87 },
];

export const TOOLS: { name: string; icon: string }[] = [
  { name: "Meta Ads", icon: "fa-brands fa-meta" },
  { name: "Google Ads", icon: "fa-brands fa-google" },
  { name: "YouTube", icon: "fa-brands fa-youtube" },
  { name: "GA4", icon: "fa-solid fa-chart-pie" },
  { name: "GTM", icon: "fa-solid fa-tags" },
  { name: "Shopify", icon: "fa-brands fa-shopify" },
  { name: "WordPress", icon: "fa-brands fa-wordpress" },
  { name: "Canva", icon: "fa-solid fa-palette" },
  { name: "Google Sheets", icon: "fa-solid fa-table" },
  { name: "Pixel", icon: "fa-solid fa-bullseye" },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Real Estate Lead Generation",
    type: "Real Estate · Facebook Ads",
    emoji: "🏠",
    gradient: "from-[#0F2A47] to-[#1A3A6A]",
    description:
      "Meta Ads lead gen campaign with tight audience stacks, lead forms, and retargeting—optimized for qualified inquiries instead of vanity clicks.",
    result: "Quality Leads Generated",
    resultIcon: "fa-solid fa-check",
  },
  {
    title: "Perfume Brand Sales Campaign",
    type: "E-Commerce · $104 Budget",
    emoji: "🌸",
    gradient: "from-[#1a0533] to-[#3b0764]",
    description:
      "Facebook & Instagram sales push with creative testing, catalog retargeting, and budget discipline to stretch every taka of ad spend.",
    result: "$104 Budget Managed",
    resultIcon: "fa-solid fa-chart-line",
  },
  {
    title: "Shopify Store Build",
    type: "Shopify · E-Commerce",
    emoji: "🛍️",
    gradient: "from-[#054c30] to-[#0d9488]",
    description:
      "Full Shopify store from scratch: collections, PDPs, trust elements, and checkout flow tuned for clarity and conversions.",
    result: "Full Store Launched",
    resultIcon: "fa-solid fa-rocket",
  },
  {
    title: "GTM & GA4 Implementation",
    type: "Analytics · Tracking",
    emoji: "🔧",
    gradient: "from-[#1c1400] to-[#854d0e]",
    description:
      "Complete GTM setup with GA4 events, conversions, and ecommerce parameters—verified end-to-end so reporting matches reality.",
    result: "100% Tracking Accuracy",
    resultIcon: "fa-solid fa-check",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Discovery",
    description:
      "Goals, offer, audience, and success metrics—aligned before a single ad goes live.",
  },
  {
    title: "Research",
    description:
      "Competitors, creatives, and funnel gaps reviewed to build a practical growth plan.",
  },
  {
    title: "Setup",
    description:
      "Accounts, pixels, tags, and tracking implemented cleanly to protect data quality.",
  },
  {
    title: "Optimize",
    description:
      "Testing cadence, budgets, and audiences refined weekly based on performance.",
  },
  {
    title: "Report",
    description:
      "Clear reporting with next-step recommendations—no jargon, just decisions.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Rafiqul Islam",
    role: "Real Estate Developer, Bangladesh",
    text: "Abu Sayed transformed our Facebook campaigns completely. Lead quality improved dramatically and cost per lead dropped significantly. Highly professional.",
    stars: 5,
    initial: "R",
  },
  {
    name: "Sumaiya Akter",
    role: "Perfume Brand Owner, Bangladesh",
    text: "Our Shopify store was set up perfectly. From product pages to checkout, everything optimized for conversions. Sales started coming in within the first week.",
    stars: 5,
    initial: "S",
  },
  {
    name: "Kamrul Hasan",
    role: "Marketing Manager, Dhaka",
    text: "The GTM and GA4 setup gave us full funnel visibility for the first time. Data-driven decisions with real confidence. A true professional.",
    stars: 5,
    initial: "K",
  },
];

export const CONTACT_SERVICES = [
  "Facebook & Meta Ads",
  "Google Ads & YouTube",
  "Shopify Development",
  "GTM & GA4",
  "Website & SEO",
  "Reporting & Strategy",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

export const ABOUT_HIGHLIGHTS: string[] = [
  "Real Client Experience",
  "Data-Driven Approach",
  "Full-Stack Marketing",
  "Fast Turnaround",
  "Clear Communication",
  "Always Learning",
];

export const ABOUT_BIO = [
  "I'm Md. Abu Sayed—a digital marketer and Shopify specialist focused on measurable growth. I combine paid media, tracking, and ecommerce execution so brands can scale with confidence.",
  "From Meta and Google campaigns to Shopify builds and GA4/GTM implementations, I prioritize clean data, sharp creative direction, and communication you can trust.",
];

export const FOOTER_SERVICES = [
  { label: "Meta Ads", href: "#services" },
  { label: "Google Ads", href: "#services" },
  { label: "Shopify", href: "#services" },
  { label: "GTM & GA4", href: "#services" },
];

export const AVAILABILITY_ROWS: { day: string; hours: string }[] = [
  { day: "Mon – Fri", hours: "10:00 AM – 8:00 PM (BST)" },
  { day: "Saturday", hours: "By appointment" },
  { day: "Sunday", hours: "Closed" },
];

export const WHAT_YOU_GET: string[] = [
  "Clear scope and timeline before work starts",
  "Tracking setup you can actually trust",
  "Weekly optimization—not “set and forget”",
  "Plain-language reporting and next steps",
];
