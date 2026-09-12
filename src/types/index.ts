/**
 * Content models for the WitchHunt site.
 *
 * These types describe the *content* the NGO owns. They are intentionally
 * independent of any UI component, so the same shapes can later be returned by
 * a backend API that reads from SharePoint.
 */

export type HackathonStatus = "current" | "previous";
export type RegistrationState = "open" | "closed" | "coming-soon";

export interface Hackathon {
  id: string;
  year: number;
  /** e.g. "WitchHunt 2.0" */
  name: string;
  /** Short tagline / edition theme */
  theme?: string;
  headline: string;
  highlightedWords?: string;
  description: string;
  status: HackathonStatus;
  statusNote?: string;
  /** ISO date string of the final event; drives the countdown. */
  finalEventDate?: string;
  eventLocation?: string;
  registrationDeadline?: string;
  heroImage?: string;
  heroVideoUrl?: string;
  outcomeSummary?: string;
}

export interface RegistrationConfig {
  state: RegistrationState;
  /** Label shown on the primary CTA. */
  ctaLabel: string;
  /** External registration platform, when registration is open. */
  registrationUrl?: string;
  /** Endpoint that receives the in-app registration form. */
  submitUrl?: string;
  closedMessage?: string;
  maxTeamSize?: number;
  teamRule?: string;
}

export interface Track {
  id: string;
  title: string;
  description: string;
  /** Lucide icon name, resolved by the UI. */
  icon: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  linkedin?: string;
}

export interface Winner {
  id: string;
  teamName: string;
  theme: string;
  members: string[];
  image?: string;
  /** 1 = winner, 2 = runner-up, 3 = special mention. */
  rank: number;
  award: "winner" | "runner-up" | "special-mention";
  /** Edition year this team won in; drives the /editions archive. */
  year?: number;
}

export interface Prize {
  id: string;
  title: string;
  amount: string;
  per: string;
  detail: string;
  icon: string;
}

export interface PrizeSummary {
  totalPool: string;
  note: string;
  footnote: string;
  prizes: Prize[];
}

export interface Partner {
  id: string;
  name: string;
  type: string;
  logo?: string;
  website?: string;
}

export interface FAQ {
  id: string;
  question: string;
  /** Plain paragraph answer, or a list of bullet points. */
  answer?: string;
  bullets?: string[];
  category: string;
}

export interface DonationInfo {
  razorpayUrl: string;
  razorpayQr?: string;
  razorpayNote?: string;
  bankAccountName?: string;
  accountNumber?: string;
  ifscCode?: string;
  accountType?: string;
  upiQr?: string;
  forexContact?: string;
  beneficiary?: string;
}

export interface HeadlineStat {
  id: string;
  value: string;
  label: string;
}

export interface JourneyStage {
  id: string;
  step: string;
  name: string;
  icon: string;
  value: string;
  caption: string;
  tags: string[];
}

export interface FunnelStage {
  id: string;
  label: string;
  count: string;
  percent: number;
}

export interface ThemeBreakdown {
  theme: string;
  ideas: number;
  prototypes: number;
  finalists: number;
}

export interface ImpactStats {
  headline: HeadlineStat[];
  journey: JourneyStage[];
  funnel: FunnelStage[];
  themeBreakdown: ThemeBreakdown[];
  benchmark: { ours: string; industry: string; label: string };
}

export interface EligibilityCriteria {
  volunteer: string[];
  mentor: string[];
}

export interface MentorVolunteerInfo {
  intro: string;
  registerUrl: string;
  eligibility: EligibilityCriteria;
}

export interface SessionRecording {
  id: string;
  week: string;
  title: string;
  description: string;
  url: string;
}

export interface Campaign {
  id: string;
  label: string;
  tagline: string;
  ctaLabel: string;
  url: string;
  enabled: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  /** Optional photo; falls back to a branded placeholder. */
  image?: string;
  /** Optional short video clip; takes priority over the image. */
  videoUrl?: string;
}

export interface AboutContent {
  title: string;
  paragraphs: string[];
  pillars: { id: string; title: string; description: string; icon: string }[];
}

export interface SiteInfo {
  organisation: string;
  organisationUrl: string;
  supportEmail: string;
  socials: { id: string; label: string; url: string; icon: string }[];
  credit: string;
  creditNote: string;
}
