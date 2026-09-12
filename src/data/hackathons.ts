import type { Hackathon, RegistrationConfig } from "@/types";
import heroAsset from "@/assets/witchhunt-hero.jpg.asset.json";

/**
 * Editable content — no component changes required to update an edition.
 * Later this file is replaced by an API response (SharePoint-backed).
 */

export const currentHackathon: Hackathon = {
  id: "witchhunt-2-0",
  year: 2026,
  name: "WitchHunt 2.0",
  theme: "AI for India — Education, Climate, Health, Smart Cities",
  headline: "Empowering Women to Build AI Solutions for India",
  highlightedWords: "Build AI Solutions",
  description:
    "Join India's largest women-led AI hackathon. Build scalable solutions across Education, Climate Action, Health, and Smart Cities.",
  status: "current",
  statusNote: "Stay Tuned for WitchHunt 2.0",
  finalEventDate: "2027-01-30T09:00:00+05:30",
  eventLocation: "Virtual bootcamps · Finals in Bengaluru",
  registrationDeadline: "8th March 2026",
  heroImage: heroAsset.url,
  // Set this when the edition video is available (e.g. an uploaded asset URL).
  // heroVideoUrl: "",
};

export const registrationConfig: RegistrationConfig = {
  state: "closed",
  ctaLabel: "Registration Closed",
  closedMessage:
    "Registrations for this edition are closed. Follow HopeWorks Foundation to be notified the moment the next edition opens.",
  maxTeamSize: 5,
  teamRule: "Teams of 2–5 members, with 50% or more women.",
  // registrationUrl: "https://hackculture.io/hackathons/witchhunt",
  // submitUrl: "",
};

export const previousHackathons: Hackathon[] = [
  {
    id: "witchhunt-1-0",
    year: 2025,
    name: "WitchHunt 1.0",
    theme: "The first Women in Technology Challenge",
    headline: "6,151 participants. 1,250 teams. 40 finalists.",
    description:
      "The inaugural edition brought together women builders from 150+ colleges across India to prototype AI solutions for Education, Climate Action, Health & Well-Being and Smart Cities, backed by a ₹19L prize pool.",
    status: "previous",
    finalEventDate: "2025-06-13T09:00:00+05:30",
    eventLocation: "Finals held in Bengaluru",
    outcomeSummary:
      "16 prizes awarded across four themes, with travel and stay fully covered for all 40 finalists.",
  },
];

export const allHackathons: Hackathon[] = [currentHackathon, ...previousHackathons];
