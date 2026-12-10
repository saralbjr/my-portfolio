export interface ExperienceArea {
  title: string;
  items: string[];
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  dateRange: string;
  description: string;
  areas: ExperienceArea[];
  /** Flat list of every responsibility (kept for components that list them in one run). */
  achievements: string[];
}

const palmMindAreas: ExperienceArea[] = [
  {
    title: "SEO & Organic Search",
    items: [
      "Keyword research and identifying relevant search opportunities.",
      "Planning SEO-focused blog topics and content strategies.",
      "Writing, optimizing, editing, and publishing website blogs.",
      "On-page SEO: headings, metadata, internal linking, and content structure.",
      "Supporting technical SEO — indexing, crawlability, and search visibility.",
      "Monitoring performance with Google Search Console and Google Analytics 4.",
    ],
  },
  {
    title: "AEO & GEO",
    items: [
      "Applying Answer Engine and Generative Engine Optimization techniques.",
      "Structuring content around search intent, user questions, and direct answers.",
      "Exploring AI-powered search visibility and content discoverability.",
      "Incorporating AEO and GEO into content planning and optimization.",
    ],
  },
  {
    title: "Meta Ads & Paid Advertising",
    items: [
      "Researching and supporting Meta campaigns across Facebook and Instagram.",
      "Exploring objectives, audience targeting, placements, and campaign structures.",
      "Supporting awareness campaign planning, setup, creatives, and messaging.",
      "Exploring performance indicators and reporting requirements.",
      "Researching Meta Marketing API capabilities and defining Meta Ads Automation requirements within DMA — automated campaign creation, monitoring, budget controls, and performance workflows.",
    ],
  },
  {
    title: "Social Media & Content Marketing",
    items: [
      "Planning and maintaining social media content calendars.",
      "Developing content for LinkedIn, Facebook, and Instagram.",
      "Writing captions, promotional copy, educational posts, and brand communication.",
      "Coordinating with designers on creatives; scheduling and publishing content.",
      "Creating content on AI, business technology, automation, and digital marketing.",
    ],
  },
  {
    title: "Product Marketing & Positioning",
    items: [
      "Researching AI product capabilities and translating features into business benefits.",
      "Writing product descriptions, marketing messages, and promotional copy.",
      "Supporting company and product brochures and business presentations.",
      "Supporting positioning for Digital Marketing Automation and other AI-powered solutions.",
    ],
  },
  {
    title: "Digital Marketing Automation (DMA)",
    items: [
      "Testing DMA features from a digital marketing team’s perspective.",
      "Evaluating AI content creation, scheduling, campaign planning, Social Inbox, and audience workflows.",
      "Evaluating analytics and performance reporting capabilities.",
      "Documenting usability issues and giving structured feedback to developers.",
      "Supporting product messaging and promotional campaigns.",
    ],
  },
  {
    title: "Platform Integrations & Marketing Operations",
    items: [
      "Coordinating platform application and review requirements for Meta, LinkedIn, TikTok, and Google.",
      "Researching API permissions and integration requirements.",
      "Preparing permission justifications, submission descriptions, and domain verification documentation.",
      "Coordinating sandbox demonstrations and Google Analytics / Search Console access.",
    ],
  },
  {
    title: "Website & Digital Presence",
    items: [
      "Developing and publishing website content; supporting messaging, structure, and SEO.",
      "Researching website search visibility and indexing.",
      "Assisting with website revamp content and product communication.",
      "Supporting Google Business Profile, online reputation, branding, and social account verification.",
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "palm-mind-ai-digital-marketing",
    title: "Digital Marketing",
    company: "Palm Mind AI",
    location: "Lalitpur, Nepal",
    dateRange: "Present",
    description:
      "I contribute to digital marketing initiatives across SEO, content marketing, paid advertising, product positioning, and marketing operations.",
    areas: palmMindAreas,
    achievements: palmMindAreas.flatMap((a) => a.items),
  },
];
