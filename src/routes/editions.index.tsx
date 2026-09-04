import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPreviousEditions } from "@/lib/content.functions";
import { siteInfo } from "@/data/content";

export const Route = createFileRoute("/editions/")({
  loader: () => getPreviousEditions(),
  head: () => ({
    meta: [
      { title: "Past Editions — WitchHunt Hackathon Archive" },
      {
        name: "description",
        content:
          "Browse every previous edition of the WitchHunt Women in Technology Challenge — themes, outcomes and winning teams.",
      },
      { property: "og:title", content: "Past Editions — WitchHunt Hackathon Archive" },
      {
        property: "og:description",
        content: "Themes, outcomes and winning teams from every previous WitchHunt edition.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EditionsIndex,
});

function EditionsIndex() {
  const editions = Route.useLoaderData();

  return (
    <>
      <main className="pt-24">
        <section className="section-pad">
          <div className="shell">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to WitchHunt
            </Link>
            <SectionHeading
              eyebrow="Archive"
              title="Past Editions"
              subtitle="Every completed edition of the Women in Technology Challenge, with its themes, results and winning teams."
            />
            {editions.length === 0 ? (
              <p className="text-muted-foreground">
                The archive will appear here once an edition is completed.
              </p>
            ) : (
              <ul className="grid gap-5 md:grid-cols-2">
                {editions
                  .slice()
                  .sort((a, b) => b.year - a.year)
                  .map((edition) => (
                    <li key={edition.id} className="card-base card-hover p-6">
                      <p className="eyebrow text-primary">
                        {edition.name} · {edition.year}
                      </p>
                      <h2 className="mt-3 font-display text-xl font-extrabold text-card-foreground">
                        {edition.headline}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {edition.description}
                      </p>
                      <Link
                        to="/editions/$year"
                        params={{ year: String(edition.year) }}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary"
                      >
                        View {edition.year} results
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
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
