export interface MetaContent {
  title: string;
  description: string;
}

export interface HeroContent {
  availability: string;
  yearLabel: string;
  eyebrow: string;
  firstName: string;
  lastName: string;
  role: string;
  intro: string;
  bullets: string[];
  motionPhrases: string[];
  resumeHref: string;
  resumeSummary: string[];
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface SummaryCard {
  title: string;
  description: string;
}

export interface CapabilityCard {
  id: string;
  kicker: string;
  title: string;
  description: string;
}

export interface GitHubActivity {
  title: string;
  profileHref?: string;
  months: string[];
  dayLabels: string[];
  weeks: number[][];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  description: string;
  portraitSrc: string;
  portraitAlt: string;
  leadQuote: string;
  profileFacts: ProfileFact[];
  summaryCards: SummaryCard[];
  capabilityCards: CapabilityCard[];
  githubActivity: GitHubActivity;
  skills: string[];
  stats: StatItem[];
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  note: string;
}

export interface ProjectsContent {
  eyebrow: string;
  title: string;
  description: string;
  items: ProjectItem[];
}

export type JourneyTone = "current" | "completed" | "upcoming";
export type BadgeVariant = "lime" | "neutral" | "red";

export interface JourneyStage {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  description: string;
  period: string;
  tone: JourneyTone;
  badgeVariant: BadgeVariant;
  accentLabel?: string;
}

export interface JourneyContent {
  eyebrow: string;
  title: string;
  description: string;
  stages: JourneyStage[];
  certificates: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SocialCard extends SocialLink {
  handle: string;
}

export interface ContactMethod {
  label: string;
  value: string;
  href: string;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  description: string;
  leadTitle: string;
  methods: ContactMethod[];
  socials: SocialLink[];
  socialCards: SocialCard[];
}

export interface FooterContent {
  role: string;
  location: string;
}

export interface PortfolioContent {
  meta: MetaContent;
  hero: HeroContent;
  marqueeItems: string[];
  about: AboutContent;
  projects: ProjectsContent;
  journey: JourneyContent;
  contact: ContactContent;
  footer: FooterContent;
}
