export interface NavItem {
  label: string;
  href: string;
}

export const OFFICIAL_LINKS = {
  delegate: 'https://worldaishow.com/mumbai/enterprise/attend/delegate',
  sponsor: 'https://worldaishow.com/mumbai/enterprise/sponsorship-enquiry',
  speaker: 'https://worldaishow.com/mumbai/enterprise/speaker-enquiry',
  partnership: 'https://worldaishow.com/mumbai/enterprise/media-enquiry',
  associationPartner: 'https://worldaishow.com/mumbai/enterprise/attend/association-partner/',
  agenda: 'https://worldaishow.com/mumbai/enterprise/agenda',
  standards: 'https://worldaishow.com/mumbai/enterprise/attend/sponsor',
} as const;

export interface MetricItem {
  value: string;
  label: string;
  icon: string;
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  organization: string;
  shortOrg: string;
  image: string;
  remoteImage: string;
  initials: string;
  sector: string;
  focusAreas: string[];
}

export interface BenchmarkMetric {
  id: string;
  headline: string;
  category: string;
  primaryLabel: string;
  primaryValue: number;
  secondaryLabel: string;
  secondaryValue: number;
  source: string;
}

export interface PositioningPillar {
  index: string;
  tag: string;
  title: string;
  description: string;
  hasRoadmap?: boolean;
}

export interface TalkingPoint {
  index: string;
  shortTitle: string;
  title: string;
  description: string;
  keyFocus: string[];
  dayLabel: string;
  image: string;
}

export interface AudienceProfile {
  index: string;
  title: string;
  rolesSummary: string;
  description: string;
  roles: string[];
}

export interface PrioritySector {
  name: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  theme: string;
  quote: string;
  organization: string;
  partnerType: string;
  focusTag: string;
}

export interface LogoPartner {
  name: string;
  image: string;
  remoteImage: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_META = {
  title: 'World AI Show: Mumbai 2027',
  editionTag: 'THE 50TH GLOBAL EDITION',
  headline: 'The World’s Longest Running AI Show Series comes back to India.',
  subheadline:
    'The premier cross-functional executive conference addressing enterprise AI strategy, production architecture, agentic governance, and verifiable ROI.',
  dateAndPlace: '20–21 April 2027 · Mumbai',
  dates: '20–21 April 2027',
  location: 'Mumbai',
  logos: {
    primary: '/assets/logos/wais-27-enterprise-mumbai-b1.svg',
    headerDark: '/assets/logos/wais-27-enterprise-mumbai-b1.svg',
    heroWhite: '/assets/logos/wais-27-enterprise-mumbai-w1.svg',
    heroBannerWhite: '/assets/logos/wais-27-enterprise-mumbai-hero.png',
    footerWhite: '/assets/logos/wais-global-series-02.svg',
    globalSeriesDark: '/assets/logos/wais-global-series-dark.svg',
    trescon: '/assets/logos/Trescon-org.svg',
    remoteHeaderDark: 'https://worldaishow.com/mumbai/enterprise/logos/wais-27-enterprise-mumbai-b1.svg',
    remoteHeroWhite: 'https://worldaishow.com/mumbai/enterprise/logos/wais-27-enterprise-mumbai-w1.svg',
    remoteHeroBannerWhite: 'https://worldaishow.com/mumbai/enterprise/logos/wais-27-enterprise-mumbai-White.svg',
    remoteFooterWhite: 'https://worldaishow.com/assets/img/subbrands/wais-global-series-02.svg',
    remoteTrescon: 'https://worldaishow.com/mumbai/enterprise/logos/Trescon-org.svg',
  },
  youtubeReelUrl: 'https://www.youtube.com/embed/ZQ8-RcE79HE?rel=0&modestbranding=1&autoplay=1',
  youtubeAftermovieUrl: 'https://www.youtube.com/embed/voBXbrgV7GU?rel=0&modestbranding=1&autoplay=1',
  officialBaseUrl: 'https://worldaishow.com/mumbai/enterprise',
};

// Section 1: Approved Nav (sticky)
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Agenda', href: '#agenda' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Partners', href: '#partners' },
  { label: 'Networking', href: '#networking' },
];

// Section 2: Hero Event Stats Line
export const HERO_EVENT_STATS = [
  { value: '300+', label: 'Qualified CXOs' },
  { value: '45+', label: 'Speakers and Panelists' },
  { value: '93%', label: 'Decision Makers' },
  { value: '5', label: 'Content Pillars' },
];

// Section 3: Series Highlights (Approved exact figures)
export const SERIES_HIGHLIGHTS: MetricItem[] = [
  { value: '48+', label: 'Global Editions', icon: 'award' },
  { value: '52K+', label: 'C-Level Attendees', icon: 'building' },
  { value: '2600+', label: 'Speakers', icon: 'mic' },
  { value: '1650+', label: 'Exhibitors', icon: 'layout-grid' },
  { value: '830+', label: 'Media Partners', icon: 'radio' },
];

// Section 4: Our Reach (Approved exact figures)
export const REACH_METRICS: MetricItem[] = [
  { value: '16M+', label: 'General Media', icon: 'globe' },
  { value: '19M+', label: 'Targeted Media', icon: 'target' },
  { value: '220K+', label: 'Twitter', icon: 'share' },
  { value: '170K+', label: 'LinkedIn', icon: 'briefcase' },
  { value: '150K+', label: 'Direct Email', icon: 'mail' },
];

// Section 5: Past Series Speakers (Exact approved order of 8 cards)
export const PAST_SPEAKERS: Speaker[] = [
  {
    id: 'sumnesh-joshi',
    name: 'Sumnesh Joshi',
    role: 'Deputy Director General, Ministry of Communication',
    organization: 'Government of India',
    shortOrg: 'Govt. of India',
    image: '/assets/speakers/Sumnesh-Joshi.png?v=2',
    remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/speakers/brandbook-cutouts/Sumnesh-Joshi.png',
    initials: 'SJ',
    sector: 'Public Sector & Sovereign Infrastructure',
    focusAreas: ['National Digital Public Infrastructure', 'Sovereign AI Policy', 'Telecom Governance'],
  },
  {
    id: 'ashwini-tewari',
    name: 'Ashwini Tewari',
    role: 'Managing Director',
    organization: 'State Bank of India',
    shortOrg: 'SBI',
    image: '/assets/speakers/Ashwini.png?v=2',
    remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/speakers/brandbook-cutouts/Ashwini.png',
    initials: 'AT',
    sector: 'Banking & Financial Services',
    focusAreas: ['Enterprise Risk & Compliance', 'Core Banking AI Scale', 'Board-Level ROI'],
  },
  {
    id: 'cp-gurnani',
    name: 'CP Gurnani',
    role: 'Co-Founder & Executive Vice Chairman',
    organization: 'AIonOS',
    shortOrg: 'AIonOS',
    image: '/assets/speakers/Chander-Prakash.png?v=2',
    remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/speakers/brandbook-cutouts/Chander-Prakash.png',
    initials: 'CG',
    sector: 'Enterprise AI Transformation',
    focusAreas: ['Operating-Model Reinvention', 'Global Delivery Architecture', 'C-Suite AI Strategy'],
  },
  {
    id: 'tapan-singhel',
    name: 'Tapan Singhel',
    role: 'MD & CEO',
    organization: 'Bajaj Allianz General Insurance',
    shortOrg: 'Bajaj Allianz',
    image: '/assets/speakers/Tapan-Singhel.png?v=2',
    remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/speakers/brandbook-cutouts/Tapan-Singhel.png',
    initials: 'TS',
    sector: 'Insurance & Enterprise Operations',
    focusAreas: ['Claims Automation', 'Customer Trust Guardrails', 'Human-in-the-Loop Workflows'],
  },
  {
    id: 'kirti-patil',
    name: 'Kirti Patil',
    role: 'Chief Technology Officer',
    organization: 'Kotak Mahindra Life Insurance',
    shortOrg: 'Kotak Life',
    image: '/assets/speakers/Kirti-Patil.png?v=2',
    remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/speakers/brandbook-cutouts/Kirti-Patil.png',
    initials: 'KP',
    sector: 'BFSI Technology Architecture',
    focusAreas: ['Hybrid Cloud & Data Fabrics', 'Production MLOps', 'Regulated AI Systems'],
  },
  {
    id: 'shruti-kashyap',
    name: 'Shruti Kashyap',
    role: 'Chief Information Officer',
    organization: 'Hindustan Unilever',
    shortOrg: 'HUL',
    image: '/assets/speakers/Shruti-Kshyap.png?v=2',
    remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/speakers/brandbook-cutouts/Shruti-Kshyap.png',
    initials: 'SK',
    sector: 'Consumer Goods & Supply Chain',
    focusAreas: ['Enterprise Data Sovereignty', 'Supply Chain Intelligence', 'Workforce Enablement'],
  },
  {
    id: 'saumer-kumar-phukan',
    name: 'Saumer Kumar Phukan',
    role: 'Director, Head of Customer & Partner Engineering',
    organization: 'Intel India',
    shortOrg: 'Intel India',
    image: '/assets/speakers/Saumer.png?v=2',
    remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/speakers/brandbook-cutouts/Saumer.png',
    initials: 'SP',
    sector: 'Enterprise Compute & Infrastructure',
    focusAreas: ['AI-Ready Compute Stacks', 'Workload Placement', 'Latency & Edge Optimization'],
  },
  {
    id: 'sangeeta-roy',
    name: 'Sangeeta Roy',
    role: 'Director, Software & Services Partner Business',
    organization: 'Intel India',
    shortOrg: 'Intel India',
    image: '/assets/speakers/Sangeeta-Roy.png?v=2',
    remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/speakers/brandbook-cutouts/Sangeeta-Roy.png',
    initials: 'SR',
    sector: 'Enterprise Partner Ecosystems',
    focusAreas: ['Ecosystem Interoperability', 'Production Deployment Playbooks', 'Enterprise Scaling'],
  },
];

// Section 6: Five Pillars (Exact verbatim content + futuristic luminous AI concept visuals)
export const TALKING_POINTS: TalkingPoint[] = [
  {
    index: '01',
    shortTitle: 'Strategy & Value',
    title: 'Enterprise AI strategy and business value',
    description:
      'Use-case scale decisions, executive outcome ownership, board-level productivity metrics.',
    keyFocus: ['Use-Case Scale Decisions', 'Executive Outcome Ownership', 'Board-Level Productivity Metrics'],
    dayLabel: 'DAY 01',
    image: '/images/pillars/enterprise_ai_strategy.jpg',
  },
  {
    index: '02',
    shortTitle: 'Pilot to Production',
    title: 'Pilot to production and workflow redesign',
    description:
      'Continuous integration, latency, exception handling, and human-in-the-loop workflows.',
    keyFocus: ['Continuous Integration', 'Latency & Exception Handling', 'Human-in-the-Loop Workflows'],
    dayLabel: 'DAY 01',
    image: '/images/pillars/pilot_to_production_v2.jpg',
  },
  {
    index: '03',
    shortTitle: 'Agentic Autonomy',
    title: 'Agentic AI and accountable autonomy',
    description:
      'Agent identity, tool permissions, approval gates, auditability, and failure containment.',
    keyFocus: ['Agent Identity & Permissions', 'Approval Gates', 'Auditability & Containment'],
    dayLabel: 'DAY 02',
    image: '/images/pillars/agentic_ai.jpg',
  },
  {
    index: '04',
    shortTitle: 'Data & Architecture',
    title: 'Data & architecture (The AI-ready stack)',
    description:
      'Data quality and context retrieval, real-time enterprise access, API fabrics, hybrid/multi-cloud workload placement, interoperability, and data sovereignty.',
    keyFocus: ['Data Quality & Retrieval', 'API Fabrics & Interoperability', 'Hybrid/Multi-Cloud & Sovereignty'],
    dayLabel: 'DAY 02',
    image: '/images/pillars/data_architecture.jpg',
  },
  {
    index: '05',
    shortTitle: 'Governance & Trust',
    title: 'Governance, security and proportionate trust',
    description:
      'Proportionate risk tiering, synthetic media safeguards, and compliance guidelines.',
    keyFocus: ['Proportionate Risk Tiering', 'Synthetic Media Safeguards', 'Compliance Guidelines'],
    dayLabel: 'DAY 02',
    image: '/images/pillars/governance_security_india.jpg',
  },
];

// Section 7: Why this room (Approved 4 pillars + Deloitte 2026 benchmarks context)
export const POSITIONING_PILLARS: PositioningPillar[] = [
  {
    index: '01',
    tag: 'Production focus',
    title: 'Not an awareness conference',
    description:
      'We do not debate whether AI will transform enterprise. We address the integration, monitoring, and workflow redesign required after launch.',
  },
  {
    index: '02',
    tag: 'Executive buying group',
    title: 'Not a developer hackathon',
    description:
      'It gathers the cross-functional enterprise buying group: CIOs, CAIOs, CDOs, COOs, CISOs, and transformation leaders.',
  },
  {
    index: '03',
    tag: 'Editorial integrity',
    title: 'Not an uncapped vendor showcase',
    description:
      'Editorial integrity is preserved. Sponsored sessions are standardized at 30 minutes, vetted for implementation proof, and strictly capped.',
  },
  {
    index: '04',
    tag: 'India series launchpad',
    title: 'Not a one-off event',
    description:
      'It is the launchpad of the World AI Show Series in India, building momentum directly toward the national Series Finale in late 2027.',
    hasRoadmap: true,
  },
];

export const BENCHMARKS: BenchmarkMetric[] = [
  {
    id: 'adoption',
    headline: '40% vs 28%',
    category: 'India AI adoption vs global benchmark',
    primaryLabel: 'India Enterprise Adoption',
    primaryValue: 40,
    secondaryLabel: 'Global Benchmark',
    secondaryValue: 28,
    source: 'Deloitte, State of AI in the Enterprise: India Insights (2026)',
  },
  {
    id: 'redesign',
    headline: '44% vs 17%',
    category: 'Process redesign vs reinvention',
    primaryLabel: 'Selected-process redesign',
    primaryValue: 44,
    secondaryLabel: 'Fundamental business-model reinvention',
    secondaryValue: 17,
    source: 'Deloitte, State of AI in the Enterprise: India Insights (2026)',
  },
  {
    id: 'agentic',
    headline: '74% vs 21%',
    category: 'Agentic AI ambition vs governance',
    primaryLabel: 'Expect moderate+ agentic AI within 2 years',
    primaryValue: 74,
    secondaryLabel: 'Mature governance for autonomous agents',
    secondaryValue: 21,
    source: 'Deloitte, State of AI in the Enterprise',
  },
];

// Section 8: The complete enterprise buying unit (Exact verbatim copy)
export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    index: '01',
    title: 'Enterprise technology leadership',
    rolesSummary: 'TECHNOLOGY LEADERSHIP',
    description:
      'CIOs, CTOs, and Chief AI Officers setting enterprise platforms and deployment roadmaps.',
    roles: ['CIO', 'CTO', 'CAIO'],
  },
  {
    index: '02',
    title: 'Enterprise architecture & data',
    rolesSummary: 'ARCHITECTURE & DATA',
    description:
      'CDOs and Chief Architects modernizing real-time data fabrics and cloud integration.',
    roles: ['CDO', 'Chief Architects'],
  },
  {
    index: '03',
    title: 'Operations & transformation',
    rolesSummary: 'OPERATIONS & TRANSFORMATION',
    description:
      'COOs and Business Heads establishing human-AI handoffs and productivity metrics.',
    roles: ['COO', 'Business Heads'],
  },
  {
    index: '04',
    title: 'Risk, security & compliance',
    rolesSummary: 'RISK, SECURITY & COMPLIANCE',
    description:
      'CISOs, GRC Heads, and Legal Counsel instituting guardrails, audit trails, and agent permissions.',
    roles: ['CISO', 'GRC', 'Legal'],
  },
];

export const PRIORITY_SECTORS: PrioritySector[] = [
  { name: 'BFSI', icon: 'building-2' },
  { name: 'Retail and Ecommerce', icon: 'shopping-bag' },
  { name: 'Telecom', icon: 'radio-tower' },
  { name: 'Healthcare and Pharma', icon: 'heart-pulse' },
  { name: 'Manufacturing', icon: 'factory' },
  { name: 'Government and Smart Cities', icon: 'landmark' },
  { name: 'Energy and Utilities', icon: 'zap' },
  { name: 'Supply Chain', icon: 'truck' },
  { name: 'Media', icon: 'clapperboard' },
  { name: 'Travel', icon: 'plane' },
  { name: 'Education', icon: 'graduation-cap' },
  { name: 'Agriculture', icon: 'sprout' },
];

// Section 9: Testimonials + Logo Wall
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'microsoft',
    theme: 'Structured Organization & Follow-Up',
    quote:
      "We'd like to acknowledge Trescon for all the great efforts and structured organization with thorough follow ups and accommodation.",
    organization: 'Microsoft',
    partnerType: 'Enterprise Cloud & AI Partner',
    focusTag: 'Cloud & Copilot Ecosystem',
  },
  {
    id: 'cloudflare',
    theme: 'Proactive Execution & Delivery',
    quote:
      'It was a great experience to work with Trescon. The team is super-efficient, proactive, and goes above and beyond to make the most out of the situation.',
    organization: 'Cloudflare',
    partnerType: 'Connectivity & Security Partner',
    focusTag: 'AI Security & Edge Network',
  },
  {
    id: 'sap',
    theme: 'Solution-Oriented Excellence',
    quote:
      'Ridiculously efficient is the phrase that comes to mind when I think about the team at Trescon. They have a sense of strong motivation and aims for excellence all the time. The team is creative, energetic, solution-oriented and highly motivated with great communication skills.',
    organization: 'SAP',
    partnerType: 'Enterprise Applications Partner',
    focusTag: 'Core Enterprise Workflows',
  },
  {
    id: 'ddn',
    theme: 'Curated Buyer & Solution Mix',
    quote:
      'The thing I like the most is that Trescon has the right mix of users who are exploring AI, and the vendors who have the solutions.',
    organization: 'DDN Storage',
    partnerType: 'AI Data Infrastructure Partner',
    focusTag: 'High-Scale AI Infrastructure',
  },
];

export const PAST_SPONSORS: LogoPartner[] = [
  { name: 'Dell Technologies & Intel', image: '/assets/sponsors/Dell-Technologies-Intel.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/Dell-Technologies-Intel.webp' },
  { name: 'Hewlett Packard Enterprise', image: '/assets/sponsors/hewlett-packard.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/hewlett-packard.webp' },
  { name: 'HCLTech', image: '/assets/sponsors/hcl.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/hcl.webp' },
  { name: 'Happiest Minds', image: '/assets/sponsors/happiest-minds.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/happiest-minds.webp' },
  { name: 'KPMG', image: '/assets/sponsors/kpmg.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/kpmg.webp' },
  { name: 'SAP', image: '/assets/sponsors/sap.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/sap.webp' },
  { name: 'Oracle', image: '/assets/sponsors/oracle.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/oracle.webp' },
  { name: 'Google Cloud', image: '/assets/sponsors/google-cloud.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/google-cloud.webp' },
  { name: 'Snowflake', image: '/assets/sponsors/Snowflake.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/Snowflake.webp' },
  { name: 'UiPath', image: '/assets/sponsors/ui-path.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/ui-path.webp' },
  { name: 'Automation Anywhere', image: '/assets/sponsors/automation-anywhere.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/automation-anywhere.webp' },
  { name: 'eClerx', image: '/assets/sponsors/eclerx.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/eclerx.webp' },
  { name: 'Searce', image: '/assets/sponsors/Searce.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/Searce.webp' },
  { name: 'Vernacular.ai', image: '/assets/sponsors/vernacular-ai.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/vernacular-ai.webp' },
  { name: 'Denodo', image: '/assets/sponsors/Denodo.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/Denodo.webp' },
  { name: 'Cisco', image: '/assets/sponsors/cisco.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/india-past/cisco.webp' },
];

export const GOVERNMENTS_AND_ASSOCIATIONS: LogoPartner[] = [
  { name: 'MeitY, Govt. of India', image: '/assets/governments/meit.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/meit.webp' },
  { name: 'MoRTH, Govt. of India', image: '/assets/governments/mrt-govt-of-india.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/mrt-govt-of-india.webp' },
  { name: 'NITI Aayog', image: '/assets/governments/niti-aayog.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/niti-aayog.webp' },
  { name: 'National e-Governance Division', image: '/assets/governments/NeGD.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/NeGD.webp' },
  { name: 'Digital India', image: '/assets/governments/digital-india.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/digital-india.webp' },
  { name: 'Government of Maharashtra', image: '/assets/governments/govt-maharashtra.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/govt-maharashtra.webp' },
  { name: 'Government of Andhra Pradesh', image: '/assets/governments/govt-andhra-pradesh.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/govt-andhra-pradesh.webp' },
  { name: 'Dubai Police', image: '/assets/governments/dubai-police.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/dubai-police.webp' },
  { name: 'DIFC', image: '/assets/governments/difc.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/difc.webp' },
  { name: 'Dubai Economy', image: '/assets/governments/dubai-economy.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/dubai-economy.webp' },
  { name: 'Supreme Council of Energy', image: '/assets/governments/supreme-council.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/supreme-council.webp' },
  { name: 'Ministry of Finance', image: '/assets/governments/ministry-of-finance.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/ministry-of-finance.webp' },
  { name: 'Petroleum Development Oman', image: '/assets/governments/petroleum-development-oman.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/petroleum-development-oman.webp' },
  { name: 'Oman Chamber of Commerce', image: '/assets/governments/oman-chmaber-of-commerce.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/oman-chmaber-of-commerce.webp' },
  { name: 'Oman Banks Association', image: '/assets/governments/oman-banks-association.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/oman-banks-association.webp' },
  { name: 'Qatar Financial Centre', image: '/assets/governments/qfc.webp', remoteImage: 'https://worldaishow.com/mumbai/enterprise/images/sponsors/governments/qfc.webp' },
];

export const STRATEGIC_MEDIA_PARTNERS: LogoPartner[] = [
  { name: 'NDTV Profit', image: '/assets/media/ndtv-profit.png', remoteImage: '/assets/media/ndtv-profit.png' },
  { name: 'Business Standard', image: '/assets/media/business-standard.png', remoteImage: '/assets/media/business-standard.png' },
  { name: 'International Business Times', image: '/assets/media/international-business-times.png', remoteImage: '/assets/media/international-business-times.png' },
  { name: 'Analytics Insight', image: '/assets/media/analytics-insight.png', remoteImage: '/assets/media/analytics-insight.png' },
  { name: 'The CEO Magazine', image: '/assets/media/the-ceo-magazine.png', remoteImage: '/assets/media/the-ceo-magazine.png' },
  { name: 'Dailyhunt', image: '/assets/media/dailyhunt.png', remoteImage: '/assets/media/dailyhunt.png' },
  { name: 'siliconindia', image: '/assets/media/siliconindia.png', remoteImage: '/assets/media/siliconindia.png' },
  { name: 'Metro TV', image: '/assets/media/metro-tv.png', remoteImage: '/assets/media/metro-tv.png' },
  { name: 'ACN Newswire', image: '/assets/media/acn-newswire.png', remoteImage: '/assets/media/acn-newswire.png' },
  { name: 'CIO Tech Outlook', image: '/assets/media/cio-tech-outlook.png', remoteImage: '/assets/media/cio-tech-outlook.png' },
  { name: 'Industry Outlook', image: '/assets/media/industry-outlook.png', remoteImage: '/assets/media/industry-outlook.png' },
  { name: 'TICE', image: '/assets/media/tice.png', remoteImage: '/assets/media/tice.png' },
  { name: 'Business Outreach', image: '/assets/media/business-outreach.png', remoteImage: '/assets/media/business-outreach.png' },
  { name: 'MSME Reporter', image: '/assets/media/msme-reporter.png', remoteImage: '/assets/media/msme-reporter.png' },
  { name: 'News Patrolling', image: '/assets/media/news-patrolling.png', remoteImage: '/assets/media/news-patrolling.png' },
  { name: 'ZEX PR WIRE', image: '/assets/media/zex-pr-wire.png', remoteImage: '/assets/media/zex-pr-wire.png' },
];

// Section 12: FAQ (Synced to exact approved Five Pillars order & 48+ editions)
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-wais',
    question: 'What is World AI Show: Mumbai 2027?',
    answer:
      'World AI Show: Mumbai 2027 (The 50th Global Edition) is a two-day executive conference for 300+ CIOs, CTOs, Chief AI Officers, CDOs, CISOs, COOs, and enterprise transformation leaders turning AI pilots into governed, measurable enterprise performance.',
  },
  {
    id: 'india-series',
    question: 'How does Mumbai connect to the wider World AI Show Series in India?',
    answer:
      'Mumbai serves as the official India series launchpad — initiating a multi-city executive roadmap across regional chapters (Q2–Q3 2027) and culminating in the 2027 National Series Finale (Q4).',
  },
  {
    id: 'delegate-qualification',
    question: 'Who qualifies for a Delegate Pass?',
    answer:
      'The Delegate Pass is by invitation and qualification, reserved for senior enterprise technology, data, operations, and risk leaders (CIOs, CTOs, CAIOs, CDOs, COOs, CISOs, and Business Heads) holding an active mandate to deploy enterprise AI.',
  },
  {
    id: 'two-day-programme',
    question: 'What does the 2-day programme cover?',
    answer:
      'The 2-day programme is structured around five content pillars: (01) Enterprise AI strategy and business value, (02) Pilot to production and workflow redesign, (03) Agentic AI and accountable autonomy, (04) Data and architecture (the AI-ready stack), and (05) Governance, security and proportionate trust.',
  },
  {
    id: 'commercial-standards',
    question: 'What are the speaking durations and standardized booth sizes for sponsors?',
    answer:
      'Commercial partnerships feature 30-minute standalone stage thought leadership sessions, standardized 9 sqm and 12 sqm exhibition spaces, and curated closed-door CXO boardrooms for 15 pre-qualified executives.',
  },
  {
    id: 'where-and-when',
    question: 'Where and when does the event take place?',
    answer:
      'The conference takes place across 2 Days on 20–21 April 2027 in Mumbai, India.',
  },
  {
    id: 'organiser',
    question: 'Who organises the World AI Show Series?',
    answer:
      "World AI Show: Mumbai 2027 is organised by Trescon, the team behind the world's longest-running AI summit series — with 48+ global editions, 52K+ C-level attendees, 2,600+ speakers, 1,650+ exhibitors, and 830+ media partners.",
  },
];

export const FOOTER_LINKS = {
  event: [
    { label: 'Home', href: '#home' },
    { label: 'Agenda', href: '#agenda' },
    { label: 'Speakers', href: '#speakers' },
    { label: 'Partners', href: '#partners' },
    { label: 'Networking', href: '#networking' },
  ],
  enquiries: [
    { label: 'Book Tickets', href: OFFICIAL_LINKS.delegate },
    { label: 'Apply to Speak', href: OFFICIAL_LINKS.speaker },
    { label: 'Apply for Partnership', href: OFFICIAL_LINKS.partnership },
    { label: 'Enquire for Sponsorship', href: OFFICIAL_LINKS.sponsor },
  ],
  organiser: [
    { label: 'Trescon', href: 'https://www.tresconglobal.com/' },
    { label: 'About Us', href: 'https://tresconglobal.com/about-us/' },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/showcase/world-ai-show/', icon: 'linkedin' },
    { label: 'Twitter / X', href: 'https://x.com/WorldAIShow', icon: 'twitter' },
    { label: 'Instagram', href: 'https://www.instagram.com/world_ai_show?igsh=anRibHE4OHFlOHM%3D', icon: 'instagram' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCrJB-EsWzCNPk34FO_N8Qew/videos', icon: 'youtube' },
  ],
};
