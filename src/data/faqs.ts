import type { FAQ } from "@/types";

export const faqCategories = [
  "General Participation & Team Structure",
  "Mentorship Program Access",
  "Logistics, Scheduling & Documentation",
  "Project Scope & Submissions",
  "Judging, IP & Safety",
] as const;

export const faqs: FAQ[] = [
  {
    id: "who-can-participate",
    category: "General Participation & Team Structure",
    question: "Who can participate as a teammate or mentor?",
    bullets: [
      "The hackathon is open to both technical and non-technical participants, including working and non-working women.",
      "Retired parents aged 60+ are encouraged to join as teammates — experience is a huge asset and there is no upper age limit.",
      "Mentors should be experienced developers, designers, product managers, or industry professionals willing to guide participants.",
      "Mentoring is a voluntary and unpaid role — a way to give back to the community and network with other professionals.",
    ],
  },
  {
    id: "team-requirements",
    category: "General Participation & Team Structure",
    question: "What are the team requirements?",
    bullets: [
      "Teams must have a minimum of 2 members and a maximum of 5.",
      "Solo participation is not allowed.",
      "Teams must have a majority of women — at least 50% or more (e.g. one woman and one man in a two-person team is acceptable).",
      "Participants are responsible for forming their own teams; organizers will not match individuals.",
    ],
  },
  {
    id: "external-members",
    category: "General Participation & Team Structure",
    question: "Are external or inter-college members allowed?",
    bullets: [
      "Yes, inter-college and inter-county teams are permitted.",
      "Teams may include members from outside the HopeWorks community.",
      "Some teams may be joined by one HopeWorks Scholar — this does not impact the standard team size limit.",
    ],
  },
  {
    id: "mentoring-process",
    category: "Mentorship Program Access",
    question: "How does the mentoring process work?",
    bullets: [
      "Mentorship is included as part of the hackathon experience at no additional cost.",
      "A mentor is assigned to each team based on skills, time zone, and the issues described — no manual signup needed.",
      "Once assigned, the team and mentor will receive a common email to connect.",
    ],
  },
  {
    id: "mentee-role",
    category: "Mentorship Program Access",
    question: 'What is the role of a "Mentee"?',
    bullets: [
      "A mentee is any participant or team member who seeks guidance from mentors during the hackathon.",
      "Participants are limited to one role — you cannot be both a mentee and a team lead.",
      "An AI background is not mandatory; bootcamps will be conducted to help with AI literacy.",
    ],
  },
  {
    id: "mentor-scope",
    category: "Mentorship Program Access",
    question: "What will mentors do and not do?",
    bullets: [
      "Mentors will: assist with scoping ideas, choosing tech stacks, debugging, UX feedback, and pitching/storytelling.",
      "Mentors will not: write large chunks of code, finish tasks on the team's behalf, or guarantee a win.",
      "Their role is to guide and suggest approaches — not deliver the final project.",
    ],
  },
  {
    id: "registration-docs",
    category: "Logistics, Scheduling & Documentation",
    question: "How do I register and what documentation is needed?",
    bullets: [
      "Use the official registration link provided by the organizers.",
      "A student or company ID is typically required; recent graduates may upload a previous college ID.",
      "Participants not affiliated with an institution may use any standard photo ID.",
    ],
  },
  {
    id: "online-offline",
    category: "Logistics, Scheduling & Documentation",
    question: "Is this event offline or online?",
    bullets: [
      "All workshops, bootcamps, and learning sessions are 100% virtual.",
      "The final round is an offline event held in Bengaluru — no hybrid option for the finale.",
      "The exact venue will be finalized and shared soon.",
      "Mentors associated with the top 40 teams are required to attend the final event.",
    ],
  },
  {
    id: "demo-day-absence",
    category: "Logistics, Scheduling & Documentation",
    question: "What if a member can't attend the offline Demo Day?",
    bullets: [
      "A team member may contribute remotely if they cannot attend in person due to valid commitments (e.g. an internship).",
      "This must be disclosed upfront with documented proof.",
      "Logistics for remote participation must be organized by the team itself.",
    ],
  },
  {
    id: "communication-travel",
    category: "Logistics, Scheduling & Documentation",
    question: "How do we communicate and handle travel?",
    bullets: [
      "Mentorship timings and modes are determined between the team and their mentor.",
      "Organizers recommend creating a WhatsApp or alternate group for quick coordination.",
      "All mentoring calls are expected to be recorded.",
      "For offline rounds, travel via authorized modes will be reimbursed against invoices, and accommodation in Bengaluru will be arranged by HopeWorks.",
    ],
  },
  {
    id: "own-ideas",
    category: "Project Scope & Submissions",
    question: "Do we choose our own ideas?",
    answer:
      "Teams have autonomy in project selection, but must work within the four predefined theme areas established for the hackathon.",
  },
  {
    id: "physical-prototypes",
    category: "Project Scope & Submissions",
    question: "Can we build physical prototypes?",
    answer:
      "Physical prototypes involving liquid or solid substances are allowed if they follow safety guidelines and receive prior approval. Teams must clearly outline the technology and requirements behind any physical prototype.",
  },
  {
    id: "shortlisting",
    category: "Project Scope & Submissions",
    question: "How many teams will be shortlisted?",
    answer:
      "Once the full Proof of Concept (PoC) is submitted, only the top 40 teams from all entries will be shortlisted to move forward to the offline final stage.",
  },
  {
    id: "ip-judging",
    category: "Judging, IP & Safety",
    question: "Who owns the project and how is it judged?",
    bullets: [
      "Teams retain full ownership of the intellectual property (IP) they build — mentors do not gain IP rights by advising.",
      "Mentors are expected to maintain confidentiality and not share or reuse your specific ideas.",
      "Submissions are evaluated based on predefined judging criteria and weightages, which will be shared with participants.",
      "Mentors are not involved in the final judging process.",
    ],
  },
  {
    id: "conflict-safety",
    category: "Judging, IP & Safety",
    question: "What if there is a conflict or safety concern?",
    bullets: [
      "If a mentor or teammate is disrespectful or violates the code of conduct, end the interaction immediately.",
      "Report the incident to the official support email to request a mentor change or further investigation.",
      "Organizers will investigate and may take disciplinary action, including removing participants from the event.",
    ],
  },
];
