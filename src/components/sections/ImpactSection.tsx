import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import type { ImpactStats } from "@/types";

export function ImpactSection({ stats }: { stats: ImpactStats }) {
  return (
    <section id="impact" className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="By The Numbers"
          title="A Five-Stage Impact Model"
          subtitle="How thousands of registrations became 40 finalists and 16 award-winning solutions."
        />

        <ol className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          {stats.journey.map((stage) => (
            <li key={stage.id} className="card-base card-hover flex flex-col p-5">
              <div className="flex items-center justify-between">
                <span
                  className="grid size-10 place-items-center rounded-xl text-primary-foreground"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <Icon name={stage.icon} className="size-5" />
                </span>
                <span className="font-display text-xs font-extrabold tracking-[0.16em] text-muted-foreground/60">
                  {stage.step}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-extrabold uppercase tracking-[0.1em] text-muted-foreground">
                {stage.name}
              </h3>
              <p className="mt-1 font-display text-3xl font-extrabold text-card-foreground">
                {stage.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stage.caption}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {stage.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-secondary px-2.5 py-1 text-[0.7rem] font-semibold text-secondary-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="card-base p-6">
            <h3 className="text-base font-extrabold text-card-foreground">
              Participation Funnel
            </h3>
            <ul className="mt-5 grid gap-4">
              {stats.funnel.map((stage) => (
                <li key={stage.id}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold text-card-foreground">{stage.label}</span>
                    <span className="font-display font-extrabold text-primary">
                      {stage.count}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
                    role="img"
                    aria-label={`${stage.label}: ${stage.percent}% of registered teams`}
                  >
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${stage.percent}%`,
                        background: "var(--gradient-brand)",
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-secondary/70 p-4 text-sm text-secondary-foreground">
              <strong className="font-extrabold">{stats.benchmark.ours}</strong>{" "}
              {stats.benchmark.label.toLowerCase()} — versus an industry average of{" "}
              <strong className="font-extrabold">{stats.benchmark.industry}</strong>.
            </p>
          </div>

          <div className="card-base overflow-hidden p-6">
            <h3 className="text-base font-extrabold text-card-foreground">Theme Breakdown</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[26rem] border-collapse text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-[0.1em] text-muted-foreground">
                    <th scope="col" className="pb-3 pr-3 font-extrabold">
                      Theme
                    </th>
                    <th scope="col" className="pb-3 px-3 text-right font-extrabold">
                      Ideas
                    </th>
                    <th scope="col" className="pb-3 px-3 text-right font-extrabold">
                      Prototypes
                    </th>
                    <th scope="col" className="pb-3 pl-3 text-right font-extrabold">
                      Finalists
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stats.themeBreakdown.map((row) => (
                    <tr key={row.theme} className="border-t border-border">
                      <th
                        scope="row"
                        className="py-3 pr-3 text-left font-semibold text-card-foreground"
                      >
                        {row.theme}
                      </th>
                      <td className="px-3 py-3 text-right tabular-nums text-muted-foreground">
                        {row.ideas}
                      </td>
                      <td className="px-3 py-3 text-right tabular-nums text-muted-foreground">
                        {row.prototypes}
                      </td>
                      <td className="py-3 pl-3 text-right font-extrabold tabular-nums text-primary">
                        {row.finalists}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
