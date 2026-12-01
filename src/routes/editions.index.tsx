import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ImagePlus, Video } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { getPreviousEditions } from "@/lib/content.functions";
import { siteInfo } from "@/data/content";
import type { Hackathon } from "@/types";

export const Route = createFileRoute("/editions/")({
  loader: () => getPreviousEditions(),
  head: () => ({
    meta: [
      { title: "Past Editions — WitchHunt Hackathon Archive" },
      {
        name: "description",
        content:
          "Explore completed WitchHunt editions, the ideas built by women-led teams, and the people behind their impact.",
      },
      { property: "og:title", content: "Past Editions — WitchHunt Hackathon Archive" },
      {
        property: "og:description",
        content: "Explore WitchHunt editions, their themes, outcomes, and winning teams.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EditionsIndex,
});

function EditionMedia({ edition }: { edition: Hackathon }) {
  if (edition.heroVideoUrl) {
    return (
      <video
        className="aspect-video w-full rounded-lg object-cover"
        src={edition.heroVideoUrl}
        controls
        playsInline
        preload="metadata"
        aria-label={`${edition.name} highlights`}
      />
    );
  }

  if (edition.heroImage) {
    return (
      <img
        src={edition.heroImage}
        alt={`${edition.name} edition cover`}
        loading="lazy"
        className="aspect-video w-full rounded-lg object-cover"
      />
    );
  }

  return <MediaPlaceholder label="Edition cover photo" />;
}

function MediaPlaceholder({ label }: { label: string }) {
  return (
    <div
      className="grid aspect-video w-full place-items-center rounded-lg border border-dashed border-border bg-secondary"
      role="img"
      aria-label={`${label} placeholder`}
    >
      <div className="flex flex-col items-center gap-2 text-primary">
        <div className="flex items-center gap-2">
          <ImagePlus className="size-6" aria-hidden="true" />
          <Video className="size-6" aria-hidden="true" />
        </div>
        <span className="text-xs font-bold uppercase text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}

function EditionsIndex() {
  const editions = Route.useLoaderData().slice().sort((a, b) => b.year - a.year);

  return (
    <>
      <main>
        <section className="surface-ink px-5 pb-12 pt-24 md:px-8 md:pb-14 md:pt-28">
          <div className="shell">
            <Link
              to="/"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-on-ink-muted transition-colors hover:text-on-ink"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              WitchHunt home
            </Link>

            <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <p className="eyebrow text-brand-pink">The archive</p>
                <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">
                  Past Editions
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-ink-muted">
                  A record of the ideas, teams, and milestones shaping women-led innovation.
                </p>
              </div>
              <div className="card-glass flex items-center gap-4 px-5 py-4 md:min-w-48">
                <span className="font-display text-4xl font-extrabold text-gold">
                  {String(editions.length).padStart(2, "0")}
                </span>
                <span className="max-w-24 text-sm font-semibold text-on-ink-muted">
                  completed {editions.length === 1 ? "edition" : "editions"}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="shell">
            <header className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-primary">Explore the archive</p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  Every edition, one story at a time
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                Open an edition to revisit its challenge, results, and teams.
              </p>
            </header>

            {editions.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border bg-secondary/50 px-6 py-10 text-center">
                <p className="font-display text-xl font-extrabold text-foreground">
                  The archive is getting ready
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Completed editions will appear here.
                </p>
              </div>
            ) : (
              <ul className="grid gap-6">
                {editions.map((edition) => (
                  <li key={edition.id}>
                    <Link
                      to="/editions/$year"
                      params={{ year: String(edition.year) }}
                      className="card-base card-hover group grid overflow-hidden rounded-xl md:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]"
                    >
                      <div className="bg-secondary/50 p-3 sm:p-4">
                        <EditionMedia edition={edition} />
                      </div>
                      <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-9">
                        <p className="eyebrow text-primary">
                          {edition.name} <span aria-hidden="true">·</span> {edition.year}
                        </p>
                        <h3 className="mt-3 font-display text-2xl font-extrabold text-card-foreground sm:text-3xl">
                          {edition.headline}
                        </h3>
                        {edition.theme ? (
                          <p className="mt-3 text-sm font-bold text-primary">{edition.theme}</p>
                        ) : null}
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {edition.description}
                        </p>
                        {edition.outcomeSummary ? (
                          <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-semibold leading-relaxed text-card-foreground">
                            {edition.outcomeSummary}
                          </p>
                        ) : null}
                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-primary">
                          View {edition.year} edition
                          <ArrowUpRight
                            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer info={siteInfo} hackathonName="WitchHunt" />
    </>
  );
}