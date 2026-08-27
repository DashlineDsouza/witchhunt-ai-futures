import type {
  AboutContent,
  Campaign,
  DonationInfo,
  ImpactStats,
  MentorVolunteerInfo,
  Partner,
  PrizeSummary,
  SessionRecording,
  SiteInfo,
  TimelineItem,
  Track,
} from "@/types";

export const about: AboutContent = {
  title: "About The Challenge",
  paragraphs: [
    "WitchHunt empowers women and girls across India to build practical, scalable AI solutions that address real challenges in Education, Climate Action, Health, and Smart Cities. The program combines mentorship, workshops, and cutting-edge resources to help teams progress from prototype to pilot, creating measurable impact in critical social sectors.",
    "Beyond a hackathon, WitchHunt is a movement championing diversity in tech and proving that when women lead in AI, innovation thrives. Join a community of changemakers, gain access to industry experts, and transform bold ideas into solutions that make a difference across India.",
  ],
  pillars: [
    {
      id: "mentorship",
      title: "1:1 Mentorship",
      description:
        "Every team is matched with an industry mentor for scoping, tech choices, debugging and pitching.",
      icon: "users",
    },
    {
      id: "workshops",
      title: "Bootcamps & Workshops",
      description:
        "20+ virtual sessions and 22+ hours of content on AI tools, data, ethics and solution crafting.",
      icon: "graduation-cap",
    },
    {
      id: "resources",
      title: "Resources & Recognition",
      description:
        "Certificates, incubation pathways and recognition — with travel and stay covered for finalists.",
      icon: "sparkles",
    },
    {
      id: "community",
      title: "A National Community",
      description:
        "Builders from 150+ colleges and 600+ cities, united by technology for social impact.",
      icon: "heart-handshake",
    },
  ],
};

export const tracks: Track[] = [
  {
    id: "education",
    title: "Education",
    description:
      "Develop AI solutions to improve learning outcomes, increase access to quality education, and personalize learning experiences for students across India.",
    icon: "graduation-cap",
  },
  {
    id: "climate",
    title: "Climate Action",
    description:
      "Create innovative solutions to mitigate climate challenges, promote sustainability, and help communities adapt to environmental changes.",
    icon: "leaf",
  },
  {
    id: "health",
    title: "Health & Well-Being",
    description:
      "Build technology solutions for scalable healthcare delivery, mental health support, and community well-being initiatives.",
    icon: "heart-pulse",
  },
  {
    id: "smart-cities",
    title: "Smart Cities",
    description:
      "Design AI-driven solutions for urban resilience, efficient public services, and improved quality of life in Indian cities.",
    icon: "building-2",
  },
];

export const timeline: TimelineItem[] = [
  {
    id: "registration",
    date: "8th March 2026",
    title: "Registration & Team Formation",
    description: "Participants register and form teams to kickstart their hackathon journey.",
  },
  {
    id: "bootcamp",
    date: "14th & 15th March 2026",
    title: "Bootcamp",
    description:
      "Hands-on sessions, mentorship, and guidance to help teams refine their ideas and approach.",
  },
  {
    id: "proposal",
    date: "8th April 2026",
    title: "Proposal / Idea Submission",
    description: "Teams submit their ideas and proposals aligned with the hackathon themes.",
  },
  {
    id: "poc",
    date: "13th May 2026 (by 11:59 PM IST)",
    title: "POC Submission",
    description:
      "Submission of proof of concept demonstrating the feasibility and core functionality of the idea.",
  },
  {
    id: "jury",
    date: "26th May 2026",
    title: "Jury Decision Closure",
    description: "Evaluation process concludes and final decisions are made by the jury panel.",
  },
  {
    id: "finalists",
    date: "30th May 2026",
    title: "Finalist Announcement",
    description: "Top teams are announced and move forward to the final stage.",
  },
  {
    id: "demo-day",
    date: "13th June 2026",
    title: "Demo Day",
    description: "Finalists present their solutions live to the jury and audience.",
  },
  {
    id: "conference",
    date: "14th June 2026",
    title: "Conference",
    description: "Closing event with talks, networking, and celebration of innovation.",
  },
];

export const prizeSummary: PrizeSummary = {
  totalPool: "₹19,00,000",
  note: "Support, incubation opportunities, mentorship and recognition included.",
  footnote:
    "All participants receive Certificates & Recognition. Travel and stay fully covered for all 40 finalists.",
  prizes: [
    {
      id: "winners",
      title: "Winners",
      amount: "₹2.5L",
      per: "Per Track",
      detail: "4 Winners × ₹2.5L = ₹10L",
      icon: "trophy",
    },
    {
      id: "runners-up",
      title: "Runners-Up",
      amount: "₹1L",
      per: "Per Track",
      detail: "4 Runners-Up × ₹1L = ₹4L",
      icon: "medal",
    },
    {
      id: "special-mentions",
      title: "Special Mentions",
      amount: "₹50K",
      per: "Per Team",
      detail: "8 Teams × ₹50K = ₹4L",
      icon: "star",
    },
  ],
};

export const impactStats: ImpactStats = {
  headline: [
    { id: "participants", value: "5,000+", label: "Women Participants" },
    { id: "teams", value: "1,000+", label: "Teams Competing" },
    { id: "finalists", value: "40", label: "Finalists" },
    { id: "prize", value: "₹19L", label: "Prize Pool" },
  ],
  journey: [
    {
      id: "registration",
      step: "01",
      name: "Registration",
      icon: "ticket",
      value: "6,151",
      caption: "participants · 1,250 teams",
      tags: ["150+ colleges", "97% students"],
    },
    {
      id: "bootcamp",
      step: "02",
      name: "Bootcamp",
      icon: "graduation-cap",
      value: "20+",
      caption: "sessions · 22+ hrs content",
      tags: ["Mega 2-day", "4 weekends", "AI tools"],
    },
    {
      id: "ideas",
      step: "03",
      name: "Idea Submission",
      icon: "lightbulb",
      value: "779",
      caption: "teams · 2,729 participants",
      tags: ["62% team rate", "4 tracks"],
    },
    {
      id: "prototype",
      step: "04",
      name: "Prototype",
      icon: "cpu",
      value: "373",
      caption: "teams · 2 jurors each",
      tags: ["30% rate", "Virtual"],
    },
    {
      id: "finals",
      step: "05",
      name: "Finals",
      icon: "trophy",
      value: "40",
      caption: "teams · 10 per theme",
      tags: ["Jun 13–14", "In-person", "16 prizes"],
    },
  ],
  funnel: [
    { id: "registered", label: "Registered Teams", count: "1,250", percent: 100 },
    { id: "ideas", label: "Idea Submission", count: "779", percent: 62 },
    { id: "prototypes", label: "Prototype Submission", count: "373", percent: 30 },
    { id: "finalists", label: "Finalists", count: "40", percent: 3 },
  ],
  themeBreakdown: [
    { theme: "Health & Well-Being", ideas: 275, prototypes: 128, finalists: 10 },
    { theme: "Smart Cities", ideas: 235, prototypes: 120, finalists: 10 },
    { theme: "Education", ideas: 178, prototypes: 81, finalists: 10 },
    { theme: "Climate Action", ideas: 92, prototypes: 44, finalists: 10 },
  ],
  benchmark: {
    ours: "30%",
    industry: "15%",
    label: "Prototype submission rate vs industry average",
  },
};

export const partners: Partner[] = [
  {
    id: "hopeworks",
    name: "HopeWorks Foundation",
    type: "Organizing Partner",
    website: "https://www.hopeskipjump.org",
  },
  { id: "ai4india", name: "AI4India", type: "Event Partner" },
  { id: "anitab", name: "AnitaB.org", type: "Impact Partner" },
  { id: "hen", name: "HEN", type: "Ecosystem Partner" },
  { id: "infosys", name: "Infosys Springboard", type: "Knowledge Accelerator" },
  { id: "skills-cafe", name: "Skills Cafe", type: "Education Partner" },
  { id: "kdem", name: "The Karnataka Digital Economy Mission", type: "Strategic Partner" },
  { id: "vitaledge", name: "VitalEdge", type: "Industry Partner" },
  { id: "w4eai", name: "Women 4 Ethical AI", type: "Ethical AI Partner" },
];

/**
 * Payment details are content, not code. The values below mirror the current
 * public page; QR images are supplied by the NGO (add the asset URLs here).
 */
export const donationInfo: DonationInfo = {
  razorpayUrl: "https://rzp.io/rzp/p3rSQiOn",
  razorpayNote: "This QR takes you to the Razorpay page of Hope Box.",
  bankAccountName: "HopeWorks Foundation",
  accountNumber: "000205031807",
  ifscCode: "ICIC0000002",
  accountType: "Current / Domestic",
  forexContact: "donations@hopeskipjump.org",
  beneficiary: "HopeWorks Foundation",
  // razorpayQr: "",
  // upiQr: "",
};

export const mentorVolunteer: MentorVolunteerInfo = {
  intro:
    "Are you interested in creating tech solutions that help change the world? Your experience can change a life. Join us as a mentor or volunteer and contribute your time, skills, and perspective.",
  registerUrl: "https://forms.gle/abJ4HptthVifnhkt7",
  eligibility: {
    volunteer: [
      "Open to students, young professionals, and HopeWorks alumni",
      "Must be 18+ and available for the hackathon duration",
      "Interest in technology, education, and social impact",
      "Willing to support event coordination and participant engagement",
    ],
    mentor: [
      "Industry professionals, academicians, or domain experts",
      "2+ years of relevant experience",
      "Expertise in tech, design, data, business, or social impact",
      "Availability during mentorship and review phases",
    ],
  },
};

export const recordings: SessionRecording[] = [
  {
    id: "w1d1",
    week: "Week 1 · Day 1",
    title: "Opening Sessions & Kickoff",
    description:
      "Introductory workshops, challenge briefs, and orientation for all registered participants.",
    url: "https://www.youtube.com/playlist?list=PLLT7Qe3VYqva_r0Ph2YVSBveJbFanvsmx",
  },
  {
    id: "w1d2",
    week: "Week 1 · Day 2",
    title: "Deep-Dive Workshops",
    description:
      "Track-specific deep dives across Education, Climate Action, Health, and Smart Cities.",
    url: "https://www.youtube.com/playlist?list=PLLT7Qe3VYqvaq7D1r3H35UkT3Jgj1ATcp",
  },
  {
    id: "w2",
    week: "Week 2",
    title: "Proposal Crafting & Mentorship",
    description:
      "Sessions on building strong proposals, ideation frameworks, and mentor introductions.",
    url: "https://www.youtube.com/playlist?list=PLLT7Qe3VYqvY-Vu64LwgtC4_Bcwy9dQlb",
  },
  {
    id: "w3",
    week: "Week 3",
    title: "AI Bootcamp & Tech Tracks",
    description:
      "Hands-on AI literacy sessions, technical bootcamps, and prototype planning guidance.",
    url: "https://www.youtube.com/playlist?list=PLLT7Qe3VYqvZVIG2i5B8XYtIWEMQPvoEQ",
  },
  {
    id: "w4",
    week: "Week 4",
    title: "Prototype Reviews & Pitching",
    description: "Demo feedback sessions, storytelling for impact, and final submission prep.",
    url: "https://www.youtube.com/playlist?list=PLLT7Qe3VYqvaYsmKN-0RNaIaBBZtGmi-j",
  },
];

export const campaign: Campaign = {
  id: "because-of-you",
  label: "Because of You",
  tagline: "Real stories. Real change.",
  ctaLabel: "Explore campaign",
  url: "https://www.hopeskipjump.org",
  enabled: true,
};

export const siteInfo: SiteInfo = {
  organisation: "HopeWorks Foundation",
  organisationUrl: "https://www.hopeskipjump.org",
  supportEmail: "support@witchhunt.in",
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/hopeworks-foundation/",
      icon: "linkedin",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/hopeworksfoundation/",
      icon: "instagram",
    },
    { id: "x", label: "X", url: "https://x.com/hopeworksf", icon: "twitter" },
    {
      id: "youtube",
      label: "YouTube",
      url: "https://www.youtube.com/@hopeworksfoundation3784",
      icon: "youtube",
    },
    {
      id: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/hopeworksIndia/",
      icon: "facebook",
    },
  ],
  credit: "Made with love by Alumni of HopeWorks",
  creditNote: "Proof that when women are given a chance, they build things that matter.",
};
