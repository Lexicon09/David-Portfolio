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
    { value: "$10.5M+", label: "Web3 OTC & Investment Volume Facilitated" },
    { value: "$69K+", label: "Direct Sales Revenue Generated" },
    { value: "30+", label: "Businesses & Entrepreneurs Supported" },
    { value: "10+", label: "VC Firms & Web3 Projects Backed" },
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
      title: "Sales Series — Week 1, Episode 01",
      topic: "Week 1",
      duration: "00:44",
      thumbnailSrc: "/images/sales-series/ep-01.jpg",
      videoSrc: "/videos/sales-series/ep-01.mp4",
    },
    {
      id: "ep-02",
      number: "02",
      week: "Week 1",
      title: "Sales Series — Week 1, Episode 02",
      topic: "Week 1",
      duration: "00:59",
      thumbnailSrc: "/images/sales-series/ep-02.jpg",
      videoSrc: "/videos/sales-series/ep-02.mp4",
    },
    {
      id: "ep-03",
      number: "03",
      week: "Week 1",
      title: "Sales Series — Week 1, Episode 03",
      topic: "Week 1",
      duration: "00:44",
      thumbnailSrc: "/images/sales-series/ep-03.jpg",
      videoSrc: "/videos/sales-series/ep-03.mp4",
    },
    {
      id: "ep-04",
      number: "04",
      week: "Week 2",
      title: "Sales Series — Week 2, Episode 04",
      topic: "Week 2",
      duration: "00:31",
      thumbnailSrc: "/images/sales-series/ep-04.jpg",
      videoSrc: "/videos/sales-series/ep-04.mp4",
    },
    {
      id: "ep-05",
      number: "05",
      week: "Week 2",
      title: "Sales Series — Week 2, Episode 05",
      topic: "Week 2",
      duration: "00:23",
      thumbnailSrc: "/images/sales-series/ep-05.jpg",
      videoSrc: "/videos/sales-series/ep-05.mp4",
    },
    {
      id: "ep-06",
      number: "06",
      week: "Week 2",
      title: "Sales Series — Week 2, Episode 06",
      topic: "Week 2",
      duration: "00:22",
      thumbnailSrc: "/images/sales-series/ep-06.jpg",
      videoSrc: "/videos/sales-series/ep-06.mp4",
    },
    {
      id: "ep-07",
      number: "07",
      week: "Week 2",
      title: "Sales Series — Week 2, Episode 07",
      topic: "Week 2",
      duration: "00:58",
      thumbnailSrc: "/images/sales-series/ep-07.jpg",
      videoSrc: "/videos/sales-series/ep-07.mp4",
    },
    {
      id: "ep-08",
      number: "08",
      week: "Week 2",
      title: "Sales Series — Week 2, Episode 08",
      topic: "Week 2",
      duration: "01:17",
      thumbnailSrc: "/images/sales-series/ep-08.jpg",
      videoSrc: "/videos/sales-series/ep-08.mp4",
    },
    {
      id: "ep-09",
      number: "09",
      week: "Week 2",
      title: "Sales Series — Week 2, Episode 09",
      topic: "Week 2",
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
    image: "/images/showcase/slide-01.jpg",
    alt: "Ogunsami David — Editorial showcase slide 01",
  },
  {
    id: "slide-02",
    label: "02 / 05",
    image: "/images/showcase/slide-02.jpg",
    alt: "Ogunsami David — Editorial showcase slide 02",
  },
  {
    id: "slide-03",
    label: "03 / 05",
    image: "/images/showcase/slide-03.jpg",
    alt: "Ogunsami David — Editorial showcase slide 03",
  },
  {
    id: "slide-04",
    label: "04 / 05",
    image: "/images/showcase/slide-04.jpg",
    alt: "Ogunsami David — Editorial showcase slide 04",
  },
  {
    id: "slide-05",
    label: "05 / 05",
    image: "/images/showcase/slide-05.jpg",
    alt: "Ogunsami David — Editorial showcase slide 05",
  },
];
