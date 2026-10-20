import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TracksSection } from "@/components/sections/TracksSection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { WinnersSection } from "@/components/sections/WinnersSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ContributeSection } from "@/components/sections/ContributeSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { RecordingsSection } from "@/components/sections/RecordingsSection";
import { PreviousEditionsSection } from "@/components/sections/PreviousEditionsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CampaignFloater } from "@/components/sections/CampaignFloater";
import { RegistrationModal } from "@/components/sections/RegistrationModal";
import { getHomeContent } from "@/lib/content.functions";
import { campaign, siteInfo } from "@/data/content";

const homeContentQuery = queryOptions({
  queryKey: ["home-content"],
  queryFn: () => getHomeContent(),
  staleTime: 5 * 60_000,
});

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(homeContentQuery),
  head: () => ({
    meta: [
      { title: "WitchHunt — Women in Technology Challenge 2026" },
      {
        name: "description",
        content:
          "India's largest women-led AI hackathon by HopeWorks Foundation. Build solutions across Education, Climate Action, Health and Smart Cities — ₹19L prize pool.",
      },
      { property: "og:title", content: "WitchHunt — Women in Technology Challenge 2026" },
      {
        property: "og:description",
        content:
          "India's largest women-led AI hackathon by HopeWorks Foundation — 4 tracks, ₹19L prize pool, 40 finalists.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "WitchHunt — Women in Technology Challenge 2026",
      },
      {
        name: "twitter:description",
        content:
          "India's largest women-led AI hackathon by HopeWorks Foundation — 4 tracks, ₹19L prize pool, 40 finalists.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { data } = useSuspenseQuery(homeContentQuery);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const openRegistration = () => setRegistrationOpen(true);

  return (
    <>
      <Navbar
        brandName={data.hackathon.name}
        ctaLabel={data.registration.ctaLabel}
        ctaDisabled={data.registration.state !== "open"}
        registrationState={data.registration.state}
        onCtaClick={openRegistration}
      />
      <main>
        <HeroSection
          hackathon={data.hackathon}
          registration={data.registration}
          stats={data.stats.headline}
          onRegisterClick={openRegistration}
        />
        <AboutSection about={data.about} />
        <TracksSection tracks={data.tracks} />
        <RoadmapSection timeline={data.timeline} />
        <AwardsSection prizes={data.prizes} />
        <WinnersSection winners={data.winners} />
        <ImpactSection stats={data.stats} />
        <TestimonialsSection testimonials={data.testimonials ?? []} />
        <TeamSection team={data.team} />
        <ContributeSection donation={data.donation} mentor={data.mentorInfo} />
        <PartnersSection partners={data.partners} />
        <RecordingsSection recordings={data.recordings} />
        <PreviousEditionsSection hackathons={data.previousHackathons} />
        <FaqSection faqs={data.faqs} />
      </main>
      <Footer info={siteInfo} hackathonName={data.hackathon.name} />
      <CampaignFloater campaign={campaign} />
      <RegistrationModal
        open={registrationOpen}
        onOpenChange={setRegistrationOpen}
        config={data.registration}
      />
    </>
  );
}
