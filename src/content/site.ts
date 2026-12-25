/**
 * All site copy and content lives here.
 * Phase 5: swap placeholder metrics, logos, case studies, video URLs, and contact links with final assets.
 */

export const site = {
  name: "Ogunsami David",
  role: "Sales & Investment",
  heroRoles: ["Sales", "Investor", "Trader", "Author"],
  heroVideo: {
    src: "/videos/hero-bg.webm" as string | null,
  },
  salinLine: "Founder of SALIN",
  headline: "I help founders sell better and raise smarter.",
  subhead:
    "Sales strategy and early-stage investment for startup founders and the investors who back them.",
  ctas: {
    // Phase 4: bookCall.href becomes the Calendly URL.
    bookCall: { label: "Book a Call", href: "#contact" },
    inquiry: { label: "Send an Inquiry", href: "#contact" },
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Sales Series", href: "#media" },
    { label: "Contact", href: "#contact" },
  ],
  socials: [
    // Phase 5: replace "#contact" with real social profile URLs.
    { id: "x", label: "X (Twitter)", href: "#contact" },
    { id: "instagram", label: "Instagram", href: "#contact" },
    { id: "linkedin", label: "LinkedIn", href: "#contact" },
    { id: "youtube", label: "YouTube", href: "#contact" },
  ] as const,
  // Phase 5: replace with real receiving email address.
  contactEmail: "hello@ogunsamidavid.com",
  copyrightYear: "2026",
};

export const proof = {
  metrics: [
    { value: "$12M+", label: "Pipeline generated for clients" },
    { value: "40+", label: "Startups advised" },
    { value: "15", label: "Early-stage investments" },
    { value: "3.2×", label: "Average sales growth" },
  ],
  logos: ["Client 1", "Client 2", "Client 3", "Client 4", "Client 5", "Client 6"],
};

export const about = {
  paragraphs: [
    "I've spent my career on both sides of the table — building sales engines that bring in revenue, and backing early-stage founders with capital and strategy.",
    "That combination shapes how I work: I look at a startup the way an investor does, then help the team sell like operators. Clear positioning, a repeatable pipeline, and numbers that hold up in a fundraise.",
  ],
  tradingNote:
    "Off the clock, I trade the markets — it keeps my instincts for risk sharp.",
};

export type CaseStudy = {
  client: string;
  sector: string;
  challenge: string;
  approach: string;
  result: string;
};

export const caseStudies: { items: CaseStudy[] } = {
  items: [
    {
      client: "Client A",
      sector: "B2B SaaS · Seed",
      challenge:
        "Strong product, but founder-led sales had stalled and the pipeline was unpredictable.",
      approach:
        "Rebuilt the ICP, introduced a simple outbound playbook, and trained the first two sales hires.",
      result: "Pipeline tripled in two quarters and the team closed its seed round.",
    },
    {
      client: "Client B",
      sector: "Fintech · Pre-seed",
      challenge:
        "Investors liked the idea but weren't convinced the team could reach customers.",
      approach:
        "Ran a 6-week sales sprint to prove demand and reshaped the pitch around real traction.",
      result: "Secured paying pilots and a lead investor for the pre-seed round.",
    },
    {
      client: "Client C",
      sector: "Marketplace · Series A",
      challenge:
        "Revenue was growing, but sales cycles were long and deal sizes were shrinking.",
      approach:
        "Restructured pricing, tightened qualification, and set up weekly pipeline reviews.",
      result: "Sales cycle cut by 40% while average deal size grew.",
    },
  ],
};

export type VideoItem = {
  id: string;
  number: string;
  title: string;
  topic: string;
  duration: string;
  thumbnailSrc: string | null;
  videoSrc: string | null;
};

export const media: {
  eyebrow: string;
  title: string;
  subtitle: string;
  channelLabel: string;
  channelHref: string;
  items: VideoItem[];
} = {
  eyebrow: "Sales series",
  title: "How I think about selling and raising.",
  subtitle:
    "10 curated clips from the sales series. Videos only load when you press play.",
  channelLabel: "Watch all 50+ videos",
  channelHref: "#contact",
  items: [
    {
      id: "sales-01",
      number: "01",
      title: "Why most founder-led sales stall after the first 10 customers",
      topic: "Founder Sales",
      duration: "02:45",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-02",
      number: "02",
      title: "Turning early customer calls into a repeatable outbound script",
      topic: "Outbound",
      duration: "03:18",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-03",
      number: "03",
      title: "What investors actually look for in your sales pipeline",
      topic: "Fundraising",
      duration: "02:54",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-04",
      number: "04",
      title: "Pricing for enterprise buyers without scaring off early adopters",
      topic: "Pricing",
      duration: "03:40",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-05",
      number: "05",
      title: "How to qualify out bad-fit leads in the first 5 minutes",
      topic: "Qualification",
      duration: "02:12",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-06",
      number: "06",
      title: "The single metric that predicts whether a seed round will close",
      topic: "Investment",
      duration: "03:05",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-07",
      number: "07",
      title: "Hiring your first two account executives without burning runway",
      topic: "Team",
      duration: "04:10",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-08",
      number: "08",
      title: "Handling the 'send me a deck' brush-off on cold outreach",
      topic: "Objections",
      duration: "01:58",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-09",
      number: "09",
      title: "Structuring pilot deals that convert into annual contracts",
      topic: "Closing",
      duration: "03:27",
      thumbnailSrc: null,
      videoSrc: null,
    },
    {
      id: "sales-10",
      number: "10",
      title: "Speaking clip: Building a revenue engine from zero to $1M ARR",
      topic: "Speaking",
      duration: "04:32",
      thumbnailSrc: null,
      videoSrc: null,
    },
  ],
};
