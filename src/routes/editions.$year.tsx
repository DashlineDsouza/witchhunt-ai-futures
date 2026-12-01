import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ImagePlus,
  MapPin,
  Quote,
  Video,
} from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { WinnersSection } from "@/components/sections/WinnersSection";
import { Icon } from "@/components/ui/Icon";
import { getEdition } from "@/lib/content.functions";
import { tracks } from "@/data/content";
import { siteInfo } from "@/data/content";
import type { Hackathon } from "@/types";

export const Route = createFileRoute("/editions/$year")({
  loader: ({ params }) => getEdition({ data: { year: Number(params.year) } }),
  head: ({ loaderData, params }) => {
    const edition =
      loaderData?.edition?.status === "previous" ? loaderData.edition : undefined;
    const title = edition
      ? `${edition.name} (${edition.year}) — WitchHunt Archive`
      : "Edition unavailable — WitchHunt Archive";
    const description = edition
      ? edition.description
      : `No completed WitchHunt edition found for ${params.year}.`;
    const coverImage = edition?.heroImage?.startsWith("https://")
      ? edition.heroImage
      : undefined;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(coverImage
          ? [
              { property: "og:image", content: coverImage },
              { name: "twitter:image", content: coverImage },
            ]
          : []),
        ...(!edition ? [{ name: "robots", content: "noindex" }] : []),
      ],
    };
  },
  component: EditionDetail,
});

const journeySteps = [
  "Registration & team formation",
  "Bootcamps & mentorship",
  "Ideas into prototypes",
  "Finalist showcase",
];

function EditionMedia({ edition }: { edition: Hackathon }) {
  if (edition.heroVideoUrl) {
    return (
      <video
        className="aspect-video w-full rounded-xl object-cover"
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
        alt={`${edition.name} event highlights`}
        className="aspect-video w-full rounded-xl object-cover"
      />
    );
  }

  return <MediaPlaceholder label="Edition cover photo or video" />;
}

function MediaPlaceholder({
  label,
  ratio = "video",
}: {
  label: string;
  ratio?: "video" | "gallery";
}) {
  const frameRatio = ratio === "gallery" ? "aspect-[3/2]" : "aspect-video";

  return (
    <div
      className={`grid ${frameRatio} w-full place-items-center rounded-lg border border-dashed border-border bg-secondary`}
      role="img"
      aria-label={`${label} placeholder`}
    >
      <div className="flex flex-col items-center gap-2 text-primary">
        <div className="flex items-center gap-2">
          <ImagePlus className="size-6" aria-hidden="true" />
          <Video className="size-6" aria-hidden="true" />
        </div>
        <span className="px-3 text-center text-xs font-bold uppercase text-muted-foreground">
          {label}
        </span>
      </div>
    </div>
  );
}

function EditionDetail() {
  const data = Route.useLoaderData();
  const edition = data.edition?.status === "previous" ? data.edition : undefined;
  const winners = edition ? data.winners : [];

  return (
    <>
      <main>
        <section className="section-pad pt-24">
          <div className="shell">
            <Link
              to="/editions"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-brand-pink"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All past editions
            </Link>

            {!edition ? (
              <div className="mt-10 max-w-2xl">
                <p className="eyebrow text-primary">WitchHunt archive</p>
                <h1 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                  Edition not found
                </h1>
                <p className="mt-3 text-muted-foreground">
                  This edition is not in the completed archive yet.
                </p>
              </div>
            ) : (
              <div className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
                <div>
                  <p className="eyebrow text-primary">
                    Archive <span aria-hidden="true">·</span> {edition.year}
                  </p>
                  <h1 className="mt-3 font-display text-4xl font-extrabold text-foreground sm:text-5xl">
                    {edition.name}
                  </h1>
                  {edition.theme ? (
                    <p className="mt-4 text-lg font-bold text-primary">{edition.theme}</p>
                  ) : null}
                  <p className="mt-4 font-display text-xl font-extrabold leading-snug text-card-foreground">
                    {edition.headline}
                  </p>
                  <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                    {edition.finalEventDate ? (
                      <div className="flex items-center gap-2">
                        <CalendarDays className="size-4 text-primary" aria-hidden="true" />
                        <dt className="sr-only">Final event</dt>
                        <dd>
                          {new Date(edition.finalEventDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </dd>
                      </div>
                    ) : null}
                    {edition.eventLocation ? (
                      <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-primary" aria-hidden="true" />
                        <dt className="sr-only">Location</dt>
                        <dd>{edition.eventLocation}</dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
                <EditionMedia edition={edition} />
              </div>
            )}
          </div>
        </section>

        {edition ? (
          <>
            <section className="section-pad bg-secondary/40">
              <div className="shell grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                <div>
                  <p className="eyebrow text-primary">The story</p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground">
                    From challenge to change
                  </h2>
                </div>
                <div className="card-base p-6 sm:p-8">
                  <p className="leading-relaxed text-muted-foreground">{edition.description}</p>
                  {edition.outcomeSummary ? (
                    <p className="mt-6 border-l-2 border-primary pl-4 font-semibold leading-relaxed text-card-foreground">
                      {edition.outcomeSummary}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>

            <section className="section-pad">
              <div className="shell">
                <header className="mb-8 max-w-2xl">
                  <p className="eyebrow text-primary">Challenge themes</p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                    Four spaces for meaningful change
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    Teams explored practical AI ideas across these social-impact themes.
                  </p>
                </header>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {tracks.map((track, index) => (
                    <li key={track.id} className="card-base flex flex-col p-5">
                      <div className="flex items-center justify-between">
                        <span className="grid size-10 place-items-center rounded-lg bg-secondary text-primary">
                          <Icon name={track.icon} className="size-5" />
                        </span>
                        <span className="font-display text-xs font-extrabold text-muted-foreground/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-extrabold text-card-foreground">
                        {track.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {track.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="section-pad bg-secondary/40">
              <div className="shell">
                <header className="mb-8 max-w-2xl">
                  <p className="eyebrow text-primary">The journey</p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                    How teams moved forward
                  </h2>
                </header>
                <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {journeySteps.map((step, index) => (
                    <li key={step} className="card-base flex items-start gap-4 p-5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="pt-1 text-sm font-bold leading-relaxed text-card-foreground">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {winners.length > 0 ? <WinnersSection winners={winners} /> : null}

            <section className="section-pad">
              <div className="shell">
                <header className="mb-8 max-w-2xl">
                  <p className="eyebrow text-primary">The moments</p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                    A challenge built together
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    Event photographs and participant stories can be added to these reserved spaces.
                  </p>
                </header>
                <ul className="grid gap-5 md:grid-cols-3">
                  {["Team moments", "Mentor sessions", "Final showcase"].map((label) => (
                    <li key={label} className="card-base overflow-hidden p-3">
                      <MediaPlaceholder label={label} ratio="gallery" />
                      <h3 className="px-2 pb-2 pt-4 font-display text-base font-extrabold text-card-foreground">
                        {label}
                      </h3>
                    </li>
                  ))}
                </ul>

                <div className="mt-12 grid gap-5 md:grid-cols-3">
                  {[
                    "Participant story",
                    "Mentor perspective",
                    "Winning team reflection",
                  ].map((label) => (
                    <article key={label} className="card-base flex flex-col gap-4 p-5">
                      <MediaPlaceholder label={`${label} photo or video`} />
                      <div className="flex items-start gap-3">
                        <Quote className="mt-0.5 size-5 shrink-0 text-brand-pink" aria-hidden="true" />
                        <div>
                          <h3 className="font-display text-base font-extrabold text-card-foreground">
                            {label}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            A verified quote and name will appear here.
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="surface-ink px-5 py-10 md:px-8">
              <div className="shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow text-brand-pink">Keep exploring</p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold">More from WitchHunt</h2>
                </div>
                <Link to="/editions" className="btn-base btn-on-ink w-fit">
                  All past editions
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </>
        ) : null}
      </main>
      <Footer info={siteInfo} hackathonName="WitchHunt" />
    </>
  );
}