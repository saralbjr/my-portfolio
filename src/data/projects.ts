export interface Project {
  id: string;
  title: string;
  /** Category line shown under the title */
  niche: string;
  description: string;
  /** Short tags shown as "Focus areas" */
  metrics: string[];
  /** Label for the tags (defaults to "Focus areas") */
  metricsLabel?: string;
  /** Shown as "My contributions" */
  strategies: string[];
  /** Optional case-study steps: only rendered when present (never invented) */
  challenges?: string;
  results?: string;
  image?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "digital-marketing-automation",
    title: "Digital Marketing Automation (DMA)",
    niche: "Product Marketing · Marketing Technology",
    description:
      "An AI-assisted platform that brings content, engagement, campaigns, and analytics into one workflow.",
    metrics: ["Product Marketing", "Platform Testing", "Meta Ads Automation"],
    strategies: [
      "Tested content, scheduling, and Social Inbox workflows.",
      "Researched Meta Ads Automation requirements.",
      "Turned findings into structured feedback for developers.",
      "Supported product positioning and messaging.",
    ],
  },
  {
    id: "meta-ads-paid-campaign-research",
    title: "Meta Ads & Paid Campaigns",
    niche: "Paid Advertising · Campaign Planning",
    description: "Planning Meta campaigns and connecting ad workflows with automation.",
    metrics: ["Facebook", "Instagram", "Meta Marketing API"],
    strategies: [
      "Researched objectives, targeting, and placements.",
      "Supported awareness campaign planning and setup.",
      "Wrote ad copy and creative requirements.",
      "Researched the Meta Marketing API for automation.",
    ],
  },
  {
    id: "seo-organic-content-development",
    title: "SEO & Organic Content",
    niche: "SEO · Content Marketing",
    description: "Search-focused content that makes AI and technology topics easy to find.",
    metrics: ["SEO", "AEO", "GEO"],
    strategies: [
      "Keyword, topic, and search intent research.",
      "SEO blog writing, editing, and publishing.",
      "On-page optimization and AEO / GEO structuring.",
      "Search performance monitoring.",
    ],
  },
  {
    id: "ai-product-marketing-positioning",
    title: "AI Product Marketing",
    niche: "Product Marketing · B2B Communication",
    description:
      "Marketing communication for Palm Mind AI’s business AI solutions — positioning and messaging, not engineering.",
    metricsLabel: "Product areas",
    metrics: [
      "DMA",
      "AI Receptionist",
      "Palm Concierge",
      "Omnichannel CX Agent",
      "Voice Agent",
      "Underwriting Assistant",
      "CIU",
      "Inter-Department AI Intelligence",
      "Pre-Tender Intelligence",
    ],
    strategies: [
      "Translated technical features into business value.",
      "Wrote product descriptions and value propositions.",
      "Built brochures and presentations.",
      "Created product-focused social content.",
    ],
  },
  {
    id: "social-media-brand-communication",
    title: "Social Media & Brand",
    niche: "Social Media · Brand Awareness",
    description: "Consistent brand communication across social channels.",
    metrics: ["LinkedIn", "Facebook", "Instagram"],
    strategies: [
      "Planned content calendars.",
      "Wrote captions and promotional copy.",
      "Briefed and coordinated with designers.",
      "Scheduled and published content.",
    ],
  },
  {
    id: "platform-integrations-application-reviews",
    title: "Platform Integrations",
    niche: "Marketing Technology · API Platforms",
    description: "Getting marketing platforms approved and connected to automation products.",
    metrics: ["Meta", "LinkedIn", "TikTok", "Google"],
    strategies: [
      "Coordinated Meta, LinkedIn, TikTok, and Google app reviews.",
      "Prepared permission justifications and submissions.",
      "Supported Google OAuth and domain verification.",
      "Coordinated demo and review requirements.",
    ],
  },
  {
    id: "website-digital-presence-development",
    title: "Website & Digital Presence",
    niche: "Website Content · SEO",
    description: "Website content, search visibility, and online reputation.",
    metrics: ["Website Content", "SEO", "Google Business Profile"],
    strategies: [
      "Wrote and published website content.",
      "Monitored indexing and search visibility.",
      "Supported website revamp messaging.",
      "Managed Google Business Profile and reputation.",
    ],
  },
];
