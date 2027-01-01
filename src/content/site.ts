/**
 * All site copy and content lives here.
 */

export const site = {
  name: "Ogunsami David",
  role: "Sales Operator · Business Growth Strategist · Investment Facilitator",
  heroRoles: [
    "Sales Operator",
    "Business Growth Strategist",
    "Investment Facilitator",
  ],
  heroVideo: {
    src: "/videos/hero-bg.webm" as string | null,
    poster: "/images/hero-poster.webp",
  },
  /** Hero portrait. null = show framed monogram placeholder until a photo is provided. */
  portraitSrc: null as string | null,
  salinLine: "Founder, SALIN Academy",
  headline: "Scale predictable revenue and connect with aligned Web3 capital.",
  subhead:
    "I help founders across direct sales and Web3 OTC & venture advisory build repeatable revenue engines, sharpen customer acquisition, and close capital structured on transparency and aligned interests.",
  ctas: {
    bookCall: { label: "Book a Call", href: "#contact" },
    caseStudies: { label: "View Case Studies", href: "#work" },
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Sales Series", href: "#media" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ],
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/david-ogunsami-51a682408?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    },
    {
      id: "x",
      label: "X (Twitter)",
      href: "https://x.com/Mmachala226945",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/mmachala_?gwpx=dHV4cXJ2dTF1dHpr",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/share/1Ee63jW7U8/",
    },
  ] as const,
  contactEmail: "Ogunsamidavid@gmail.com",
  copyrightYear: "2026",
};

export type PartnerLogo = {
  name: string;
  src: string;
};

export const proof = {
  metrics: [
    { value: "$9.0M+", label: "Web3 OTC & Investment Volume Facilitated" },
    { value: "$59K+", label: "Direct Sales Revenue Generated" },
    { value: "26+", label: "Businesses & Entrepreneurs Supported" },
    { value: "9+", label: "VC Firms & Web3 Projects Backed" },
  ],
  logos: [
    { name: "AcquireFi", src: "/images/partners/acquirefi.webp" },
    { name: "LDA Capital", src: "/images/partners/lda-capital.webp" },
    { name: "ApeBond", src: "/images/partners/apebond.webp" },
    { name: "Amigoos Venture", src: "/images/partners/amigoos-venture.webp" },
    { name: "Enflux", src: "/images/partners/enflux-clean.webp" },
  ] satisfies PartnerLogo[],
};

export const about = {
  headingLines: [
    "Sales operator.",
    "Business growth strategist.",
    "Investment facilitator.",
  ],
  paragraphs: [
    "I’ve spent my career helping businesses generate revenue, strengthen customer relationships, and build sustainable growth strategies. Across sales and business development, I’ve generated over $69K in sales and helped 30+ businesses and young entrepreneurs improve customer acquisition and revenue generation.",
    "My work also spans the Web3 investment ecosystem—facilitating over $10M in investment opportunities across OTC deals, supporting 10+ projects in fundraising, and partnering with 10+ venture capital firms.",
    "Across both industries, the biggest challenge is trust. My approach is simple: build businesses that generate consistent revenue, connect founders with the right capital, and structure deals on transparency and aligned interests.",
  ],
};

export type CaseStudy = {
  client: string;
  sector: string;
  logoSrc: string | null;
  badgeText?: string;
  lightLogoBg?: boolean;
  featured?: boolean;
  challenge: string;
  approach: string;
  result: string;
};

export type CaseStudyCategory = {
  id: "business-growth" | "investor-relations";
  label: string;
  items: CaseStudy[];
};

export const caseStudies: { categories: CaseStudyCategory[] } = {
  categories: [
    {
      id: "business-growth",
      label: "Business Growth",
      items: [
        {
          client: "G-Mage Cutz",
          sector: "Professional Grooming & Barbering",
          logoSrc: "/images/symbols/gmage-cutz.webp",
          featured: true,
          challenge:
            "Established client base, but pricing capped at ₦5,000 limited revenue potential and value perception.",
          approach:
            "Built tiered service packages with clearer value propositions, repositioned for premium pricing, and structured retention flows.",
          result:
            "Raised max haircut price from ₦5,000 to ₦13,000, doubled monthly revenue (2x), and added weekly new clients with stronger retention.",
        },
        {
          client: "TCG Media House",
          sector: "Media & Creative Services",
          logoSrc: "/images/symbols/tcg-media-house.webp",
          challenge:
            "Inconsistent monthly client flow caused by low visibility and heavy reliance on passive referrals.",
          approach:
            "Introduced consistent content creation, intentional referral asks, structured cold outreach, and targeted industry networking.",
          result:
            "Shifted away from referral-only growth to an intentional acquisition system via content, outreach, and relationships.",
        },
        {
          client: "Samlens",
          sector: "Photography & Event Services",
          logoSrc: "/images/symbols/samlens.webp",
          challenge:
            "Recurring demand existed, but the brand struggled to attract higher-value clients aligned with its pricing.",
          approach:
            "Rolled out storytelling-based content to communicate value and executed targeted cold outreach to event planners.",
          result:
            "Built active partnerships with 1–2 event planners, driving more consistent bookings and recurring revenue.",
        },
        {
          client: "Stitch by Miracle",
          sector: "Fashion & Clothing",
          logoSrc: "/images/symbols/stitch-by-miracle.webp",
          challenge:
            "Needed stronger differentiation and positioning to win consistent customers in a competitive fashion market.",
          approach:
            "Led local competitor research to study top brands’ marketing and customer experience, adapting proven practices to a stronger identity.",
          result:
            "Generated increased, more consistent customer interest and onboarded 1–2 additional regular clients.",
        },
        {
          client: "Caleb Adeosun (Lumi)",
          sector: "Product Design",
          logoSrc: "/images/symbols/caleb-adeosun.webp",
          challenge:
            "Strong technical design skill, but needed a clearer way to attract business owners and convert leads.",
          approach:
            "Introduced storytelling content around real business problem-solving, plus AI-assisted workflows to boost output and scale capacity.",
          result:
            "Supported plans to launch Lumi—expanding delivery capacity through team support and unlocking higher revenue potential.",
        },
        {
          client: "Kalvigreen",
          sector: "Haircare & Personal Care",
          logoSrc: "/images/symbols/kalvigreen.webp",
          lightLogoBg: true,
          challenge:
            "Needed better social media positioning to reach and convert customers experiencing haircare challenges.",
          approach:
            "Reworked profile/bio messaging and built problem-focused content connecting offerings directly to target customer needs.",
          result:
            "Drove stronger inbound interest with more prospective customers reaching out for haircare solutions.",
        },
        {
          client: "KN Academy",
          sector: "Trading & Financial Education",
          logoSrc: null,
          badgeText: "KN",
          challenge:
            "Needed stronger credibility and positioning to attract larger investors and build deeper client trust.",
          approach:
            "Built a transparency-first content strategy showcasing live trading activity, results, and investment value propositions.",
          result:
            "Generated inbound investor interest and opened opportunities for proprietary trading firm (prop firm) deals.",
        },
      ],
    },
    {
      id: "investor-relations",
      label: "Investor Relations & OTC",
      items: [
        {
          client: "AcquireFi",
          sector: "Web3 Investments & OTC Transactions",
          logoSrc: "/images/partners/acquirefi.webp",
          featured: true,
          challenge:
            "Sourcing liquid OTC opportunities consistently requires deep founder relationships and tight deal coordination.",
          approach:
            "Leveraged long-term founder relationship and Web3 network to coordinate liquid OTC deals across projects including Base AI, PepeCoin, and Sedra.",
          result:
            "Facilitated $5M+ in OTC transactions across 5+ projects and established a recurring deal-flow partnership.",
        },
        {
          client: "LDA Capital",
          sector: "Institutional Investment & Capital Markets",
          logoSrc: "/images/partners/lda-capital.webp",
          challenge:
            "Institutional investors need vetted, high-credibility Web3 deal flow and reliable execution networks.",
          approach:
            "Sourced and introduced vetted Web3 founders and coordinated OTC and strategic investment opportunities.",
          result:
            "Facilitated $3M+ in OTC and strategic investment transactions, deepening institutional Web3 deal access.",
        },
        {
          client: "ApeBond",
          sector: "Web3 Investment & OTC Ecosystem",
          logoSrc: "/images/partners/apebond.webp",
          challenge:
            "Fundraising Web3 projects need trusted OTC platforms and distribution networks to reach capital.",
          approach:
            "Introduced fundraising projects—including Fox AI, Sedra, and Cardera—into the ApeBond ecosystem for OTC fundraising.",
          result:
            "Facilitated $1M+ in OTC fundraising and expanded active deal flow across the platform.",
        },
        {
          client: "Amigoos Venture",
          sector: "Venture Capital & Web3 Investments",
          logoSrc: "/images/partners/amigoos-venture.webp",
          challenge:
            "Accessing credible Web3 projects and reliable deal flow requires strong trust and direct founder access.",
          approach:
            "Sourced Web3 teams, facilitated OTC transactions, and maintained ongoing deal coordination across crypto networks.",
          result:
            "Facilitated $500K+ in OTC transactions and forged new relationships with top crypto projects.",
        },
        {
          client: "Enflux",
          sector: "Web3 Investment & OTC Transactions",
          logoSrc: "/images/partners/enflux-clean.webp",
          challenge:
            "Establishing dependable liquid OTC deal flow requires consistent sourcing and smooth transaction execution.",
          approach:
            "Identified liquid OTC opportunities and connected relevant Web3 projects with investment interests.",
          result:
            "Facilitated $500K+ in liquid OTC transactions and built an ongoing partnership for future volume.",
        },
      ],
    },
  ],
};

export type VideoItem = {
  id: string;
  number: string;
  week: string;
  title: string;
  description: string;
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
    "Curated clips from Week 1 and Week 2 of the sales series. Videos only load when you press play.",
  channelLabel: "Watch all 50+ videos",
  channelHref: "#contact",
  items: [
    {
      id: "ep-01",
      number: "01",
      week: "Week 1",
      title: "Why most founder-led sales stall before $10K MRR",
      description:
        "Breaking down the shift from ad-hoc outreach to a repeatable, founder-independent revenue system.",
      topic: "Episode 01",
      duration: "00:44",
      thumbnailSrc: "/images/sales-series/ep-01.jpg",
      videoSrc: "/videos/sales-series/ep-01.mp4",
    },
    {
      id: "ep-02",
      number: "02",
      week: "Week 1",
      title: "Positioning your offer so price stops being the objection",
      description:
        "How reframing value and deal structure unlocks higher ticket sizes without extra ad spend.",
      topic: "Episode 02",
      duration: "00:59",
      thumbnailSrc: "/images/sales-series/ep-02.jpg",
      videoSrc: "/videos/sales-series/ep-02.mp4",
    },
    {
      id: "ep-03",
      number: "03",
      week: "Week 1",
      title: "Closing high-trust deals without sounding scripted",
      description:
        "Using discovery, clear qualification, and transparent next steps to turn conversations into revenue.",
      topic: "Episode 03",
      duration: "00:44",
      thumbnailSrc: "/images/sales-series/ep-03.jpg",
      videoSrc: "/videos/sales-series/ep-03.mp4",
    },
    {
      id: "ep-04",
      number: "04",
      week: "Week 2",
      title: "What investors actually look for before taking a call",
      description:
        "Traction, narrative clarity, and aligned incentives—how to make warm intros convert.",
      topic: "Episode 04",
      duration: "00:31",
      thumbnailSrc: "/images/sales-series/ep-04.jpg",
      videoSrc: "/videos/sales-series/ep-04.mp4",
    },
    {
      id: "ep-05",
      number: "05",
      week: "Week 2",
      title: "Structuring Web3 OTC deals on transparency and speed",
      description:
        "Avoiding execution friction between founders, liquid funds, and strategic buyers.",
      topic: "Episode 05",
      duration: "00:23",
      thumbnailSrc: "/images/sales-series/ep-05.jpg",
      videoSrc: "/videos/sales-series/ep-05.mp4",
    },
    {
      id: "ep-06",
      number: "06",
      week: "Week 2",
      title: "Turning one-off referrals into a predictable pipeline",
      description:
        "Replacing passive word-of-mouth with intentional outbound and partner-driven deal flow.",
      topic: "Episode 06",
      duration: "00:22",
      thumbnailSrc: "/images/sales-series/ep-06.jpg",
      videoSrc: "/videos/sales-series/ep-06.mp4",
    },
    {
      id: "ep-07",
      number: "07",
      week: "Week 2",
      title: "Qualifying out bad-fit leads in the first five minutes",
      description:
        "Why protecting your calendar is the fastest way to improve close rates and delivery.",
      topic: "Episode 07",
      duration: "00:58",
      thumbnailSrc: "/images/sales-series/ep-07.jpg",
      videoSrc: "/videos/sales-series/ep-07.mp4",
    },
    {
      id: "ep-08",
      number: "08",
      week: "Week 2",
      title: "How to follow up with VCs without losing leverage",
      description:
        "Cadence, milestone updates, and framing momentum across multi-week fundraising cycles.",
      topic: "Episode 08",
      duration: "01:17",
      thumbnailSrc: "/images/sales-series/ep-08.jpg",
      videoSrc: "/videos/sales-series/ep-08.mp4",
    },
    {
      id: "ep-09",
      number: "09",
      week: "Week 2",
      title: "Building trust in emerging markets and Web3",
      description:
        "Why clear terms, verifiable proof, and aligned upside outperform hype every time.",
      topic: "Episode 09",
      duration: "01:06",
      thumbnailSrc: "/images/sales-series/ep-09.jpg",
      videoSrc: "/videos/sales-series/ep-09.mp4",
    },
  ],
};

export type ReviewItem = {
  id: string;
  name: string;
  role: string;
  quote: string;
};

/**
 * Demo placeholder reviews until real client/partner testimonials are provided.
 */
export const reviews = {
  eyebrow: "Reviews",
  title: "What founders & partners say.",
  items: [
    {
      id: "rev-01",
      name: "Demo Founder",
      role: "Web3 Infrastructure · Seed",
      quote:
        "Placeholder review: Ogunsami brought structured investor intros and helped us close our round faster with zero wasted meetings.",
    },
    {
      id: "rev-02",
      name: "Demo Business Owner",
      role: "Consumer Services · Lagos",
      quote:
        "Placeholder review: Repositioning our pricing and sales process doubled monthly revenue without adding ad spend.",
    },
    {
      id: "rev-03",
      name: "Demo VC Partner",
      role: "Early-Stage Fund",
      quote:
        "Placeholder review: Every deal he brings is pre-vetted, transparent, and aligned from day one.",
    },
  ] satisfies ReviewItem[],
};

export type ShowcaseSlide = {
  id: string;
  label: string;
  image: string;
  alt: string;
};

/**
 * 5-slide editorial showcase.
 * Swap or reorder entries here; images live in /public/images/showcase/.
 */
export const showcaseSlides: ShowcaseSlide[] = [
  {
    id: "slide-01",
    label: "01 / 05",
    image: "/images/showcase/slide-01.webp",
    alt: "Ogunsami David — Editorial showcase slide 01",
  },
  {
    id: "slide-02",
    label: "02 / 05",
    image: "/images/showcase/slide-02.webp",
    alt: "Ogunsami David — Editorial showcase slide 02",
  },
  {
    id: "slide-03",
    label: "03 / 05",
    image: "/images/showcase/slide-03.webp",
    alt: "Ogunsami David — Editorial showcase slide 03",
  },
  {
    id: "slide-04",
    label: "04 / 05",
    image: "/images/showcase/slide-04.webp",
    alt: "Ogunsami David — Editorial showcase slide 04",
  },
  {
    id: "slide-05",
    label: "05 / 05",
    image: "/images/showcase/slide-05.webp",
    alt: "Ogunsami David — Editorial showcase slide 05",
  },
];

export type VentureItem = {
  id: string;
  name: string;
  initials: string;
  role: string;
  description: string;
  proofTag: string;
  href: string;
  ctaLabel: string;
};

export const ventures = {
  eyebrow: "Ventures",
  title: "What I've built.",
  items: [
    {
      id: "celin-academy",
      name: "Celin Academy",
      initials: "CA",
      role: "Founder",
      description:
        "Sales and business growth training academy equipping founders and operators with repeatable customer acquisition, pricing, and deal-closing systems.",
      proofTag: "Demo proof: 30+ operators & founders trained",
      href: "#contact",
      ctaLabel: "Visit",
    },
    {
      id: "defi-foundry",
      name: "DeFi Foundry",
      initials: "DF",
      role: "Founder",
      description:
        "Web3 venture and capital alignment hub connecting early-stage protocols with vetted liquidity partners, strategic OTC desks, and active ecosystem capital.",
      proofTag: "Demo proof: $9.0M+ OTC & deal flow facilitated",
      href: "#contact",
      ctaLabel: "Visit",
    },
  ] satisfies VentureItem[],
};

export type EngagementModel = {
  id: string;
  number: string;
  title: string;
  audience: string;
  description: string;
};

export const engagement = {
  eyebrow: "How we work",
  title: "Engagement models.",
  models: [
    {
      id: "sales-architecture",
      number: "01",
      title: "Sales System Architecture / Fractional Head of Sales",
      audience: "For founders scaling predictable revenue",
      description:
        "Hands-on pipeline design, offer repositioning, outbound/inbound playbooks, and close-rate optimization so revenue stops depending on guesswork.",
    },
    {
      id: "capital-alignment",
      number: "02",
      title: "Capital & Investor Alignment",
      audience: "For Web3 projects raising capital",
      description:
        "Narrative sharpening, investor readiness, warm introductions to vetted VCs and OTC desks, and transparent deal structuring.",
    },
    {
      id: "advisory-retainer",
      number: "03",
      title: "Advisory / Retainer",
      audience: "For ongoing strategy",
      description:
        "Direct weekly sounding board for leadership teams navigating GTM pivots, strategic partnerships, key hires, and high-stakes negotiations.",
    },
  ] satisfies EngagementModel[],
  qualification: {
    eyebrow: "Who I work with",
    bestFit: {
      label: "Best fit for",
      items: [
        "Post-seed Web3 teams with a live product or measurable traction",
        "Revenue-generating businesses ready to systematize outbound and pricing",
        "Founders who value transparent terms, speed, and aligned incentives",
      ],
    },
    notFit: {
      label: "Not a fit",
      items: [
        "Pre-product ideas without validation or a clear value proposition",
        "Short-term hype campaigns or unvetted token launches",
        "Teams looking for passive advice without execution ownership",
      ],
    },
  },
};

export type ProcessStep = {
  step: string;
  title: string;
};

export const processSteps: ProcessStep[] = [
  { step: "1", title: "Audit & Alignment" },
  { step: "2", title: "Pipeline / Narrative Build" },
  { step: "3", title: "Execution & Warm Intros" },
  { step: "4", title: "Scale" },
];
