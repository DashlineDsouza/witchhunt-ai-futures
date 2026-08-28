import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Countdown } from "@/components/sections/Countdown";
import type { Hackathon, HeadlineStat, RegistrationConfig } from "@/types";

interface HeroSectionProps {
  hackathon: Hackathon;
  registration: RegistrationConfig;
  stats: HeadlineStat[];
  onRegisterClick: () => void;
}

/** Highlights the configured words inside the headline without hardcoding copy. */
function renderHeadline(headline: string, highlighted?: string) {
  if (!highlighted || !headline.includes(highlighted)) return <>{headline}</>;
  const [before, after] = headline.split(highlighted);
  return (
    <>
      {before}
      <span className="gradient-text">{highlighted}</span>
      {after}
    </>
  );
}

export function HeroSection({
  hackathon,
  registration,
  stats,
  onRegisterClick,
}: HeroSectionProps) {
  const isOpen = registration.state === "open";

  return (
    <section id="top" className="surface-ink relative isolate overflow-hidden">
      {hackathon.heroVideoUrl ? (
        <video
          className="absolute inset-0 size-full object-cover opacity-30"
          src={hackathon.heroVideoUrl}
          poster={hackathon.heroImage}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : hackathon.heroImage ? (
        <img
          src={hackathon.heroImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover opacity-35"
        />
      ) : null}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.19 0.07 295 / 82%) 0%, oklch(0.19 0.07 295 / 72%) 45%, oklch(0.19 0.07 295 / 96%) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="shell relative px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
        <div className="max-w-3xl">
          <p className="eyebrow rounded-full border border-white/20 bg-white/10 px-4 py-2 text-on-ink">
            {hackathon.name}
            {hackathon.statusNote ? ` · ${hackathon.statusNote}` : null}
          </p>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl md:text-6xl">
            {renderHeadline(hackathon.headline, hackathon.highlightedWords)}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-ink-muted md:text-lg">
            {hackathon.description}
          </p>

          <dl className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-on-ink-muted">
            {hackathon.registrationDeadline ? (
              <div className="flex items-center gap-2">
                <CalendarDays className="size-4 text-brand-pink" aria-hidden="true" />
                <dt className="sr-only">Registration opens</dt>
                <dd>Registrations from {hackathon.registrationDeadline}</dd>
              </div>
            ) : null}
            {hackathon.eventLocation ? (
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-brand-pink" aria-hidden="true" />
                <dt className="sr-only">Location</dt>
                <dd>{hackathon.eventLocation}</dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {isOpen && registration.registrationUrl ? (
              <a
                href={registration.registrationUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-base btn-brand"
              >
                {registration.ctaLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <button type="button" onClick={onRegisterClick} className="btn-base btn-brand">
                {registration.ctaLabel}
              </button>
            )}
            <a href="#about" className="btn-base btn-on-ink">
              Explore the challenge
            </a>
          </div>

          {hackathon.finalEventDate ? (
            <Countdown targetDate={hackathon.finalEventDate} className="mt-12" />
          ) : null}
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="card-glass px-5 py-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-extrabold md:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.12em] text-on-ink-muted">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
