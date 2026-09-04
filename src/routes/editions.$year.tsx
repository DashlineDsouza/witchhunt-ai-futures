import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { WinnersSection } from "@/components/sections/WinnersSection";
import { getEdition } from "@/lib/content.functions";
import { siteInfo } from "@/data/content";

export const Route = createFileRoute("/editions/$year")({
  loader: ({ params }) => getEdition({ data: { year: Number(params.year) } }),
  head: ({ loaderData, params }) => {
    const title = loaderData?.edition
      ? `${loaderData.edition.name} (${loaderData.edition.year}) — WitchHunt Archive`
      : "Edition unavailable — WitchHunt Archive";
    const description = loaderData?.edition
      ? loaderData.edition.description
      : `No archived WitchHunt edition found for ${params.year}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData?.edition ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: EditionDetail,
});

function EditionDetail() {
  const { edition, winners } = Route.useLoaderData();

  return (
    <>
      <main className="pt-24">
        <section className="section-pad">
          <div className="shell">
            <Link
              to="/editions"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All past editions
            </Link>

            {!edition ? (
              <div className="mt-8">
                <h1 className="font-display text-3xl font-extrabold">Edition not found</h1>
                <p className="mt-3 text-muted-foreground">
                  We couldn&apos;t find an archived edition for that year.
                </p>
              </div>
            ) : (
              <div className="mt-8">
                <p className="eyebrow text-primary">
                  {edition.name} · {edition.year}
                </p>
                <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                  {edition.headline}
                </h1>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  {edition.description}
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
                {edition.outcomeSummary ? (
                  <p className="mt-6 rounded-2xl bg-secondary px-5 py-4 text-sm font-semibold text-secondary-foreground">
                    {edition.outcomeSummary}
                  </p>
                ) : null}
              </div>
            )}
          </div>
        </section>

        {edition && winners.length > 0 ? <WinnersSection winners={winners} /> : null}
      </main>
      <Footer info={siteInfo} hackathonName="WitchHunt" />
    </>
  );
}
