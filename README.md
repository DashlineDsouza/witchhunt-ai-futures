# WitchHunt AI Futures

# NGO Hackathon Website — Lovable Redesign & React + TypeScript Migration Prompt

I am providing an existing index.html file for an NGO hackathon website.

The existing website is currently built using plain HTML, CSS and JavaScript.

Your task is to:

1. Fully understand the existing website before changing anything.

2. Preserve all important existing content, functionality, branding and assets.

3. Redesign the website with a significantly more professional and modern UI.

4. Migrate it into a clean, maintainable React + TypeScript application.

5. Structure the application so that hackathon content can eventually be managed through SharePoint, without developers having to modify React components every year.

Do NOT simply convert the HTML line-by-line into JSX.

This should be a proper redesign and architectural migration.

---

# 1. IMPORTANT — Existing Website Is the Source of Truth

The uploaded index.html is the existing production website.

Before implementing anything, carefully inspect the entire file.

Understand:

- Existing sections

- Existing content

- Existing navigation

- Existing images

- Existing video

- Existing buttons

- Existing links

- Existing modals

- Existing forms

- Existing animations

- Existing donation functionality

- Existing team/winner data

- Existing FAQ content

- Existing branding

- Existing responsive behavior

Do not remove existing functionality simply because it is implemented poorly.

If something currently works, preserve its purpose while implementing it properly in React.

The redesign should improve the UI and code quality without losing important functionality.

---

# 2. Website Identity

The website is for:

WitchHunt — Women in Technology Challenge

It is an NGO technology/hackathon initiative focused on empowering women and girls to build technology and AI solutions for social impact.

The existing website specifically focuses on AI solutions across:

- Education

- Climate Action

- Health & Well-Being

- Smart Cities

The existing content should be treated as the source of truth for the current website.

Do not replace real existing content with generic placeholder hackathon content.

---

# 3. Existing Branding

The current website uses a strong purple/pink/orange visual identity.

The existing CSS uses colors such as:

- Purple

- Pink

- Orange

- Deep purple

- Light lavender

- White

The existing brand gradient uses a combination of:

- #a855f7

- #ec4899

- #f97316

Preserve this overall visual identity.

Do NOT redesign the website into a completely unrelated color scheme.

The redesign should feel like an evolution of the current WitchHunt website rather than a completely different brand.

Preserve the existing:

- Logo

- Brand colors

- Visual identity

- Important imagery

- WitchHunt name

- NGO identity

However, improve the visual system significantly.

---

# 4. Overall Design Direction

Redesign the website into a:

- Modern

- Professional

- Premium

- Clean

- Trustworthy

- Technology-focused

- NGO-friendly

- Visually engaging

- Responsive

website.

The final website should feel like a professionally designed technology event platform rather than a collection of HTML sections.

Use:

- Strong visual hierarchy

- Better typography

- Consistent spacing

- Consistent cards

- Consistent buttons

- Better section transitions

- Modern layouts

- Subtle gradients

- Subtle animations

- Professional hover states

- Modern responsive behavior

Do not overuse gradients, glassmorphism or animations.

The design should remain professional.

---

# 5. Main Navigation

The existing navigation contains:

- Home

- About

- Tracks

- Roadmap

- Team

- Awards

- Contribute

- Contribute CTA

The current site also has a mobile navigation/menu.

Redesign the navigation professionally.

Requirements:

- Sticky navigation

- Clear WitchHunt branding

- Smooth scrolling to sections

- Responsive mobile navigation

- Mobile menu

- Prominent CTA

- Proper keyboard accessibility

Use React state for the mobile menu instead of inline JavaScript.

---

# 6. Hero Section

The existing hero section uses a video background with a poster image and decorative shapes.

Preserve this concept.

The hero should prominently communicate:

Empowering Women to Build AI Solutions for India

The existing supporting message explains that participants build scalable solutions across:

- Education

- Climate Action

- Health

- Smart Cities

Preserve this messaging unless there is a strong design reason to reorganize it.

The current website also displays:

Stay Tuned for WitchHunt 2.0

The new design should make the upcoming/current hackathon state much clearer.

The hero should include:

- WitchHunt branding

- Hackathon title

- Strong headline

- Supporting description

- Primary CTA

- Secondary CTA where appropriate

- Hackathon status

- Event information

- Video/image background

- Strong visual hierarchy

If the registration is closed, display that state clearly.

Do not create a fake active registration flow.

---

# 7. Winners / Results Section

The existing website contains a dedicated WitchHunt Winners section.

It displays:

- Winners per theme

- Winner/team images

- Team names

- Themes

- Team members

- Winner/rank indicators

There are also special mentions/results displayed elsewhere in the existing content.

Create a polished Results & Winners section.

Use reusable components such as:

WinnersSection

WinnerCard

SpecialMentionCard

The data must not be hardcoded directly inside these components.

For example:

interface Winner {

  teamName: string;

  theme: string;

  members: string[];

  image: string;

  rank: number;

}

---

# 8. Hackathon Statistics

The existing website has multiple statistics sections.

One section displays high-level numbers such as:

- 5,000+ Women Participants

- 1,000+ Teams Competing

- 40 Finalists

- ₹19L Prize Pool

Another section called:

WitchHunt By The Numbers

contains a five-stage journey:

1. Registration

2. Bootcamp

3. Idea Submission

4. Prototype

5. Finals

It contains statistics such as:

- Participants

- Teams

- Colleges

- Sessions

- Hours of content

- Submission numbers

- Finalists

- Prizes

Preserve this information and turn it into a much more polished visual storytelling section.

Do not make it look like an administrative dashboard.

It should feel like an engaging hackathon impact/results section.

---

# 9. About The Challenge

The existing About section explains that WitchHunt empowers women and girls across India to build practical and scalable AI solutions addressing:

- Education

- Climate Action

- Health

- Smart Cities

It also describes the program's:

- Mentorship

- Workshops

- Resources

- Community

- Diversity in technology

- Social impact

Preserve this content.

Redesign the section with strong visual hierarchy and better storytelling.

---

# 10. Challenge Tracks

The existing website contains four challenge tracks:

Education

Develop AI solutions to improve learning outcomes, increase access to quality education and personalize learning.

Climate Action

Create innovative solutions to mitigate climate challenges, promote sustainability and help communities adapt.

Health & Well-Being

Build scalable technology solutions for healthcare, mental health and community well-being.

Smart Cities

Build AI-driven solutions for urban resilience, public services and quality of life.

Create reusable track cards.

Use a reusable component such as:

TracksSection

TrackCard

Use data rather than duplicating JSX.

For example:

interface Track {

  title: string;

  description: string;

  icon: string;

}

---

# 11. Event Roadmap

The existing website contains a detailed Event Roadmap:

- Registration & Team Formation

- Bootcamp

- Proposal / Idea Submission

- POC Submission

- Jury Decision Closure

- Finalist Announcement

- Demo Day

- Conference

Each timeline item contains:

- Date

- Title

- Description

Create a professional timeline component.

The timeline should be fully responsive.

On mobile, the timeline should adapt properly instead of simply shrinking the desktop version.

---

# 12. Team Section

The existing website has a Meet Our Team section containing organizers, mentors and judges.

Each person can have:

- Image

- Name

- Role

- LinkedIn profile

The existing implementation also has horizontal scrolling/carousel behavior and previous/next controls.

Recreate this functionality using React.

Create reusable components:

TeamSection

TeamCarousel

TeamMemberCard

The team data must be separate from the component.

For example:

interface TeamMember {

  name: string;

  role: string;

  image: string;

  linkedin?: string;

}

---

# 13. Mentor / Volunteer Section

The existing website contains:

Join Us as a Mentor or Volunteer

It allows users to:

- Register as a Volunteer/Mentor

- Check Volunteer Eligibility

- Check Mentor Eligibility

The eligibility information is displayed through a modal.

Preserve this functionality.

Implement the modal properly using React state.

Create reusable components such as:

MentorVolunteerSection

EligibilityModal

Do not use inline onclick JavaScript.

---

# 14. Awards & Prize Distribution

The existing website contains an Awards & Prize Distribution section.

Current information includes:

Winners:

₹2.5L per track

4 Winners × ₹2.5L = ₹10L

Runners-Up:

₹1L per track

4 Runners-Up × ₹1L = ₹4L

Special Mentions:

₹50K per team

8 Teams × ₹50K = ₹4L

It also communicates that participants receive certificates and recognition.

The existing website also mentions:

Total Prize Pool: ₹18 Lakh

and travel and stay being covered for the 40 finalists.

Preserve the actual content from the provided source.

Create reusable prize cards and a visually strong prize section.

---

# 15. Contribution / Donation Section

The existing website contains a Fund WitchHunt section.

This is an important existing feature and must NOT be removed.

It currently provides two contribution methods:

Online contribution through Razorpay.

Direct Bank Transfer.

The section displays bank transfer information and UPI QR functionality.

The current implementation includes:

- Razorpay donation CTA

- Razorpay QR code

- Bank account information

- UPI QR code

- Donation explanation

- Contact email for Forex contributions

Preserve the purpose and functionality.

However:

Do NOT expose sensitive financial information unnecessarily in mock data if the existing source indicates it is placeholder/test information.

Make the payment information configurable through the data layer.

For example:

interface DonationInfo {

  razorpayUrl: string;

  razorpayQr?: string;

  bankAccountName?: string;

  accountNumber?: string;

  ifscCode?: string;

  accountType?: string;

  upiQr?: string;

  forexContact?: string;

}

Do not hardcode this information directly inside the donation component.

---

# 16. Partners & Collaborators

The existing website contains an:

Our Partners & Collaborators

section.

It displays organizations supporting women in building impactful AI solutions.

Create a reusable partners section:

PartnersSection

PartnerCard

Partners should be driven by data.

For example:

interface Partner {

  name: string;

  logo: string;

  type: string;

  website?: string;

}

---

# 17. FAQ Section

The existing website contains an extensive FAQ section.

The FAQs cover areas including:

- Registration

- Eligibility

- External/inter-college participants

- Mentorship

- Mentee responsibilities

- Mentor responsibilities

- Documentation

- Hackathon logistics

- Scheduling

Preserve the existing FAQ content.

Create a reusable accordion component.

For example:

FAQSection

FAQCategory

FAQItem

The FAQ should be driven by data rather than having repeated JSX.

For example:

interface FAQ {

  question: string;

  answer: string;

  category: string;

}

Use React state for opening/closing FAQ items.

---

# 18. Registration

The existing website contains a registration modal/form.

The form includes fields such as:

- Full Name

- College/Corporate Email Address

- HopeCitizen status

- Batch Number when applicable

The existing JavaScript also changes the Batch Number field based on the HopeCitizen selection.

Preserve this behavior.

However, do not blindly reproduce the old implementation.

Implement it properly using React form state and validation.

If registration is currently closed, clearly display the closed state instead of pretending registration is available.

Keep the registration integration replaceable so that a future API/registration platform can be connected.

---

# 19. Existing "Because of You" Campaign

The current website contains a fixed right-side:

Because of You

campaign element.

It expands on hover and links to:

because-of-you.html

It contains messaging around:

Real stories. Real change.

Preserve this campaign concept if the page is still relevant.

Redesign it to fit naturally into the new website.

Make sure it works properly on mobile and does not cover important content.

---

# 20. Previous Hackathons

This is a new requirement.

The hackathon happens once every year.

The website should therefore support:

Current Hackathon

and

Previous Hackathons

For example:

Current Hackathon

WitchHunt 2.0

Previous Hackathons

WitchHunt 1.0

WitchHunt 2024

WitchHunt 2023

Do not create separate React implementations for every year.

Use a reusable data structure.

For example:

interface Hackathon {

  id: string;

  year: number;

  name: string;

  theme?: string;

  description: string;

  image?: string;

  status: "current" | "previous";

}

The Previous Hackathons page/section should allow new years to be added by adding data rather than creating new components.

---

# 21. IMPORTANT — SharePoint Content Management

This is one of the most important requirements.

The NGO does not want technical people to edit React code every year.

For example, if the next hackathon has:

- New dates

- New registration deadline

- New judges

- New mentors

- New sponsors

- New tracks

- New prize amounts

- New FAQs

- New roadmap

- New images

- New descriptions

the NGO staff should eventually be able to update these values in SharePoint.

The website should then retrieve the updated information.

Therefore, do not tightly couple content to components.

Bad:

<h1>WitchHunt 2026</h1>

<p>Registration closes on 30 September 2026</p>

inside the component.

Good:

<h1>{hackathon.name}</h1>

<p>{hackathon.registrationDeadline}</p>

The component should receive data.

---

# 22. Data Architecture

Create a clean data layer.

Recommended structure:

src/

├── components/

├── pages/

├── layouts/

├── services/

├── types/

├── data/

├── hooks/

├── assets/

└── utils/

Create TypeScript interfaces for:

Hackathon

Track

TimelineItem

TeamMember

Winner

Prize

Partner

FAQ

DonationInfo

RegistrationConfig

Keep data separate from UI.

For development, create mock data.

Later, this mock data will be replaced by SharePoint/API data.

---

# 23. SharePoint/API-ready Service Layer

Do NOT access mock data directly from every component.

Create a service abstraction.

For example:

hackathonService.getCurrentHackathon()

hackathonService.getPreviousHackathons()

hackathonService.getTracks()

hackathonService.getTimeline()

hackathonService.getTeam()

hackathonService.getWinners()

hackathonService.getPrizes()

hackathonService.getPartners()

hackathonService.getFAQs()

Initially these can return local mock data.

Later they should be replaceable with API calls.

The UI components should not need to change when the data source changes from:

Mock Data

to:

Backend API

to:

SharePoint

Do not scatter data-fetching logic throughout the components.

---

# 24. Do NOT Connect Directly to SharePoint Yet

For this phase, do NOT create an unnecessary direct SharePoint integration.

We are currently designing the frontend architecture.

Create the application so that a backend/API layer can later retrieve SharePoint data.

The important requirement is that the React application should already be data-driven and API-ready.

---

# 25. Content vs Presentation

Keep these separate.

Content/data:

- Hackathon name

- Dates

- Judges

- Mentors

- Tracks

- Prizes

- FAQs

- Sponsors

- Images

- Links

Presentation:

- Hero component

- Card component

- Timeline component

- FAQ accordion

- Navigation

- Footer

Changing content should NOT require changing presentation components.

---

# 26. Component Architecture

Create reusable components rather than one huge App.tsx.

Suggested components:

Navbar

HeroSection

ResultsSection

StatsSection

AboutSection

TracksSection

RoadmapSection

TeamSection

TeamMemberCard

MentorVolunteerSection

AwardsSection

PartnersSection

DonationSection

FAQSection

Footer

EligibilityModal

RegistrationModal

PreviousHackathons

CampaignFloater

Use smaller components where they improve reusability.

Do not create hundreds of unnecessary components.

---

# 27. Routing

Use React Router only where it provides real value.

At minimum, consider:

/

for the current hackathon.

And:

/previous-hackathons

for previous years.

If individual previous hackathons need their own pages, use dynamic routing such as:

/previous-hackathons/:year

Do NOT create:

/hackathon-2023

/hackathon-2024

/hackathon-2025

as separate hardcoded implementations.

---

# 28. Assets

The uploaded project contains existing assets such as:

- Logo/images

- Hero video

- Winner/team images

- Speaker/team images

- QR images

- Other campaign assets

Reuse the appropriate existing assets.

Do not replace real existing assets with random placeholder images unless an asset is genuinely missing.

Organize assets cleanly in the React project.

For example:

src/assets/

or:

public/assets/

depending on the Vite architecture.

---

# 29. Existing JavaScript Functionality

The old website contains JavaScript for several interactions, including:

- Countdown

- Modals

- FAQ accordion

- Team carousel

- Keyboard navigation

- Registration form behavior

- Mentor/volunteer eligibility modal

- Mobile menu

- Back-to-top behavior

- Campaign floater

The current website also contains analytics/tracking code.

Reimplement interactive behavior using React where appropriate.

Do NOT simply copy the old JavaScript into React.

Do not use:

document.getElementById(...)

for normal React UI state management.

Use:

- React state

- Props

- Event handlers

- Effects

- Reusable hooks where appropriate

---

# 30. Countdown

The old website contains a countdown targeting the final event date.

The new architecture should support a configurable countdown date.

Do NOT hardcode a date inside the Countdown component.

Instead:

<Countdown targetDate={hackathon.finalEventDate} />

The component should be reusable for future hackathons.

If there is no active countdown date, display an appropriate status instead.

---

# 31. Responsive Design

The website must work properly on:

- Large desktop

- Desktop

- Laptop

- Tablet

- Mobile

Pay special attention to:

- Sticky navigation

- Mobile menu

- Video hero

- Winner cards

- Statistics

- Track cards

- Timeline

- Team carousel

- Awards

- Donation cards

- Forms

- FAQ

- Footer

- Campaign floater

Do not simply shrink desktop content.

Reorganize layouts appropriately for smaller screens.

---

# 32. Accessibility

Implement basic accessibility best practices:

- Semantic HTML

- Correct heading hierarchy

- Alt text

- Keyboard navigation

- Focus states

- Accessible buttons

- Accessible modals

- Accessible FAQ controls

- Sufficient color contrast

- Proper labels for forms

Do not rely only on hover interactions.

For example, the "Because of You" campaign element should have an accessible interaction on touch devices.

---

# 33. SEO

Implement basic SEO:

- Meaningful page title

- Meta description

- Semantic HTML

- Proper heading hierarchy

- Open Graph metadata where appropriate

The title should reflect the current hackathon dynamically where practical.

---

# 34. Performance

Keep the website performant.

The existing website uses a background video.

Handle the video carefully:

- Lazy-load where appropriate

- Use a poster image

- Avoid unnecessary video loading on mobile if it negatively affects performance

- Ensure readable text over the video

- Provide a graceful fallback

Do not introduce heavy libraries without a clear reason.

---

# 35. Code Quality

The final code should be:

- Clean

- Modular

- Strongly typed

- Reusable

- Maintainable

- Beginner-friendly

- Easy to extend

- Easy to connect to an API later

Avoid:

- Huge components

- Repeated JSX

- Hardcoded hackathon content inside components

- Inline styles everywhere

- Direct DOM manipulation

- Unnecessary dependencies

- Duplicate CSS

- Poor naming

Use meaningful names.

---

# 36. Important — Do Not Lose Existing Content

During the migration, make sure you do not accidentally remove important existing sections.

The current website includes much more than:

- Hero

- About

- Tracks

- Team

It also contains:

- Winners/results

- Hackathon statistics

- Roadmap

- Team members

- Awards

- Donation/contribution

- Mentor/volunteer registration

- Eligibility

- Partners

- FAQs

- Campaign content

- Registration functionality

- Existing analytics/tracking

Preserve these concepts in the redesigned website.

---

# 37. Design Improvements Expected

The redesign should specifically improve the problems visible in the existing implementation:

- Inconsistent section styling

- Excessive inline styles

- Inconsistent spacing

- Mixed visual styles

- Large blocks of information

- Inconsistent cards

- Old-style navigation

- Dense content presentation

- Inconsistent typography

- Repeated CSS

- Mobile layout complexity

Create a consistent design system for:

- Colors

- Typography

- Spacing

- Cards

- Buttons

- Borders

- Shadows

- Section headers

- Icons

- Responsive breakpoints

---

# 38. Do Not Overdesign

Do not turn this into a generic flashy AI website.

This is an NGO hackathon.

The website should communicate:

Impact + Technology + Women + Community + Innovation

It should feel credible and trustworthy.

Avoid:

- Excessive neon effects

- Excessive animations

- Excessive glassmorphism

- Random 3D elements

- Unnecessary particle effects

- Overly futuristic UI

- Generic AI-generated illustrations everywhere

The design should remain professional.

---

# 39. Final Goal

The final application should look and feel like a completely redesigned version of the existing WitchHunt website while retaining its identity and important functionality.

The architecture should look approximately like:

React + TypeScript

        ↓

Page / Components

        ↓

Service Layer

        ↓

API / Data Layer

        ↓

SharePoint

For the current development stage:

React Components

        ↓

Service Layer

        ↓

Mock Data

Later:

React Components

        ↓

Service Layer

        ↓

Backend API

        ↓

SharePoint

The React components should not need to be rewritten when the data source changes.

---

# 40. MOST IMPORTANT INSTRUCTIONS

Before writing code:

FIRST analyze the entire uploaded index.html.

Do not start by generating a generic hackathon template.

The existing website is the source of truth for:

- Content

- Branding

- Sections

- Functionality

- Images

- Links

- Existing features

Then redesign it.

Do NOT:

- Remove existing important functionality

- Replace real content with generic content

- Create hardcoded yearly implementations

- Put hackathon content directly inside reusable components

- Create unnecessary dependencies

- Directly copy the old HTML structure into JSX

- Directly copy the old JavaScript into React

- Add features that are not required

DO:

- Preserve the existing WitchHunt identity

- Preserve important functionality

- Improve the UI substantially

- Create reusable components

- Create TypeScript data models

- Separate content from presentation

- Create a service/data layer

- Make the application SharePoint/API-ready

- Support current and previous hackathons

- Make the entire website responsive

- Make interactions accessible

- Keep the code understandable for future BCA student interns

FIRST inspect and understand the uploaded source code completely.

Then implement the redesign.

Do not omit any major existing section or functionality unless there is a clear reason.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0788888e-9ed4-47b9-8d73-4d6cd6243ad0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
