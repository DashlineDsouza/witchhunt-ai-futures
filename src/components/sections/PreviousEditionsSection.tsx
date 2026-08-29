import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Hackathon } from "@/types";

export function PreviousEditionsSection({ hackathons }: { hackathons: Hackathon[] }) {
  if (hackathons.length === 0) return null;
  return (
    <section id="editions" className="section-pad bg-secondary/40">
      <div className="shell">
        <SectionHeading eyebrow="Archive" title="Previous Editions" />
        <ul className="grid gap-5 md:grid-cols-2">
          {hackathons.map((hackathon) => (
            <li key={hackathon.id} className="card-base card-hover p-6">
              <p className="eyebrow text-primary">
                {hackathon.name} · {hackathon.year}
              </p>
              <h3 className="mt-3 font-display text-xl font-extrabold text-card-foreground">
                {hackathon.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {hackathon.description}
              </p>
              {hackathon.outcomeSummary ? (
                <p className="mt-4 rounded-2xl bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground">
                  {hackathon.outcomeSummary}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
