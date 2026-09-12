/**
 * Service layer — the ONLY place the UI reads content from.
 *
 * Today it resolves local mock data. Tomorrow each method can call a backend
 * API that reads from SharePoint; no component needs to change, because the
 * return types stay the same.
 */
import {
  about,
  campaign,
  donationInfo,
  impactStats,
  mentorVolunteer,
  partners,
  prizeSummary,
  recordings,
  siteInfo,
  timeline,
  tracks,
} from "@/data/content";
import { testimonials } from "@/data/testimonials";
import { allHackathons, currentHackathon, previousHackathons, registrationConfig } from "@/data/hackathons";
import { faqCategories, faqs } from "@/data/faqs";
import { teamMembers } from "@/data/team";
import { winners } from "@/data/winners";
import type {
  AboutContent,
  Campaign,
  DonationInfo,
  FAQ,
  Hackathon,
  ImpactStats,
  MentorVolunteerInfo,
  Partner,
  PrizeSummary,
  RegistrationConfig,
  SessionRecording,
  SiteInfo,
  TeamMember,
  Testimonial,
  TimelineItem,
  Track,
  Winner,
} from "@/types";

/** Swap this for `fetch(...)` calls when the API is ready. */
async function resolve<T>(value: T): Promise<T> {
  return value;
}

export const hackathonService = {
  getCurrentHackathon: (): Promise<Hackathon> => resolve(currentHackathon),
  getPreviousHackathons: (): Promise<Hackathon[]> => resolve(previousHackathons),
  getHackathonByYear: (year: number): Promise<Hackathon | undefined> =>
    resolve(allHackathons.find((h) => h.year === year)),
  getRegistrationConfig: (): Promise<RegistrationConfig> => resolve(registrationConfig),
  getAbout: (): Promise<AboutContent> => resolve(about),
  getTracks: (): Promise<Track[]> => resolve(tracks),
  getTimeline: (): Promise<TimelineItem[]> => resolve(timeline),
  getTeam: (): Promise<TeamMember[]> => resolve(teamMembers),
  getWinners: (): Promise<Winner[]> => resolve(winners),
  getPrizes: (): Promise<PrizeSummary> => resolve(prizeSummary),
  getImpactStats: (): Promise<ImpactStats> => resolve(impactStats),
  getPartners: (): Promise<Partner[]> => resolve(partners),
  getFAQs: (): Promise<{ items: FAQ[]; categories: string[] }> =>
    resolve({ items: faqs, categories: [...faqCategories] }),
  getDonationInfo: (): Promise<DonationInfo> => resolve(donationInfo),
  getMentorVolunteerInfo: (): Promise<MentorVolunteerInfo> => resolve(mentorVolunteer),
  getRecordings: (): Promise<SessionRecording[]> => resolve(recordings),
  getTestimonials: (): Promise<Testimonial[]> => resolve(testimonials),
  getCampaign: (): Promise<Campaign> => resolve(campaign),
  getSiteInfo: (): Promise<SiteInfo> => resolve(siteInfo),

  /** Everything the home page needs, in one call. */
  async getHomePageContent() {
    const [
      hackathon,
      registration,
      aboutContent,
      trackList,
      timelineItems,
      team,
      winnerList,
      prizes,
      stats,
      partnerList,
      faqData,
      donation,
      mentorInfo,
      recordingList,
      testimonialList,
      previous,
    ] = await Promise.all([
      this.getCurrentHackathon(),
      this.getRegistrationConfig(),
      this.getAbout(),
      this.getTracks(),
      this.getTimeline(),
      this.getTeam(),
      this.getWinners(),
      this.getPrizes(),
      this.getImpactStats(),
      this.getPartners(),
      this.getFAQs(),
      this.getDonationInfo(),
      this.getMentorVolunteerInfo(),
      this.getRecordings(),
      this.getTestimonials(),
      this.getPreviousHackathons(),
    ]);

    return {
      hackathon,
      registration,
      about: aboutContent,
      tracks: trackList,
      timeline: timelineItems,
      team,
      winners: winnerList,
      prizes,
      stats,
      partners: partnerList,
      faqs: faqData,
      donation,
      mentorInfo,
      recordings: recordingList,
      testimonials: testimonialList,
      previousHackathons: previous,
    };
  },
};

export type HomePageContent = Awaited<ReturnType<typeof hackathonService.getHomePageContent>>;

/** Registration submission is isolated here so a real API can replace it. */
export interface RegistrationSubmission {
  name: string;
  email: string;
  hopeCitizen: "Yes" | "No";
  batchNumber?: string | undefined;
  teamMembers?: string | undefined;
}

export const registrationService = {
  async submit(
    payload: RegistrationSubmission,
    config: RegistrationConfig,
  ): Promise<{ ok: boolean; message: string }> {
    if (config.state !== "open" || !config.submitUrl) {
      return {
        ok: false,
        message: config.closedMessage ?? "Registration is currently closed.",
      };
    }

    const response = await fetch(config.submitUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    return response.ok
      ? { ok: true, message: "Registration received. Check your inbox for next steps." }
      : { ok: false, message: "We couldn't submit your registration. Please try again." };
  },
};
