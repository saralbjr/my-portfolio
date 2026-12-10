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
    niche: "Product Marketing | Marketing Technology | Platform Evaluation",
    description:
      "An AI-assisted digital marketing operations platform designed to bring content creation, audience engagement, campaign management, and marketing analytics into a connected workflow.",
    metrics: ["Product Marketing", "Marketing Technology", "Platform Evaluation"],
    strategies: [
      "Explored and tested platform functionality.",
      "Evaluated content creation and social media management workflows.",
      "Tested audience engagement and Social Inbox features.",
      "Researched Meta Ads Automation requirements.",
      "Evaluated campaign management and advertising workflow possibilities.",
      "Documented product feedback and communicated improvements to developers.",
      "Supported product positioning and marketing communication.",
    ],
  },
  {
    id: "meta-ads-paid-campaign-research",
    title: "Meta Ads & Paid Campaign Research",
    niche: "Paid Advertising | Campaign Planning | Marketing Automation",
    description:
      "Working on Meta advertising initiatives and exploring ways to connect advertising workflows with marketing automation.",
    metrics: ["Paid Advertising", "Campaign Planning", "Marketing Automation"],
    strategies: [
      "Researched Meta campaign objectives and structures.",
      "Explored audience targeting and advertising placements.",
      "Supported awareness campaign planning and setup.",
      "Worked on advertising copy and creative requirements.",
      "Researched Meta Marketing API capabilities.",
      "Identified potential advertising automation requirements for DMA.",
    ],
  },
  {
    id: "seo-organic-content-development",
    title: "SEO & Organic Content Development",
    niche: "SEO | Content Marketing | Organic Growth",
    description:
      "Developing search-focused content to support organic visibility and communicate AI and technology-related topics to relevant audiences.",
    metrics: ["SEO", "Content Marketing", "AEO & GEO"],
    strategies: [
      "Keyword and topic research.",
      "Search intent analysis.",
      "SEO blog writing and editing.",
      "On-page content optimization.",
      "Blog publishing and content management.",
      "AEO and GEO-focused content structuring.",
      "Search performance monitoring.",
    ],
  },
  {
    id: "ai-product-marketing-positioning",
    title: "AI Product Marketing & Positioning",
    niche: "Product Marketing | Brand Communication | B2B Marketing",
    metricsLabel: "Product areas",
    description:
      "Supporting the marketing communication of Palm Mind AI’s business-focused AI solutions. My involvement is focused on marketing, product communication, and positioning — not software engineering or product development ownership.",
    metrics: [
      "Digital Marketing Automation (DMA)",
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
      "Product research and feature understanding.",
      "Product descriptions and value proposition development.",
      "Marketing brochures and presentations.",
      "Product-focused social media content.",
      "Promotional messaging and educational content.",
      "Translating technical capabilities into business-oriented language.",
    ],
  },
  {
    id: "social-media-brand-communication",
    title: "Social Media & Brand Communication",
    niche: "Social Media Marketing | Content Development | Brand Awareness",
    description:
      "Supporting consistent digital communication and brand visibility across social media channels.",
    metrics: ["LinkedIn", "Facebook", "Instagram"],
    strategies: [
      "Social media content planning.",
      "LinkedIn, Facebook, and Instagram content development.",
      "Creative briefing and coordination.",
      "Social media copywriting.",
      "Content scheduling and publishing.",
      "Educational and promotional content development.",
    ],
  },
  {
    id: "platform-integrations-application-reviews",
    title: "Platform Integrations & Application Reviews",
    niche: "Marketing Technology | API Platforms | Digital Operations",
    description:
      "Supporting the platform approval and integration processes required to connect marketing platforms and automation products.",
    metrics: ["Meta", "LinkedIn", "TikTok", "Google"],
    strategies: [
      "Researched Meta Marketing API access requirements.",
      "Supported LinkedIn Community Management API application and review processes.",
      "Coordinated TikTok application review requirements.",
      "Supported Google OAuth verification documentation.",
      "Prepared permission justifications and submission descriptions.",
      "Coordinated domain verification and demonstration requirements.",
    ],
  },
  {
    id: "website-digital-presence-development",
    title: "Website & Digital Presence Development",
    niche: "Website Content | SEO | Digital Branding",
    description:
      "Supporting website content, search visibility, and online brand communication.",
    metrics: ["Website Content", "SEO", "Digital Branding"],
    strategies: [
      "Website content research and development.",
      "SEO-focused website content.",
      "Search indexing and visibility monitoring.",
      "Product and service messaging.",
      "Website revamp content support.",
      "Google Business Profile and online reputation activities.",
    ],
  },
];
