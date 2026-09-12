import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TimelineItem } from "@/types";

/**
 * Horizontal "progress track" roadmap on large screens, stacked cards on mobile.
 * Deliberately different from the classic centred vertical timeline.
 */
export function RoadmapSection({ timeline }: { timeline: TimelineItem[] }) {
  return (
    <section id="roadmap" className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="Roadmap"
          title="The Journey, Stage by Stage"
          subtitle="From registration to demo day — every milestone in one place."
        />

        {/* Desktop: numbered track */}
        <ol className="relative hidden gap-6 lg:grid lg:grid-cols-4">
          <span
            className="absolute left-0 right-0 top-6 h-px"
            style={{ background: "var(--gradient-brand)" }}
            aria-hidden="true"
          />
          {timeline.map((item, index) => (
            <li key={item.id} className="relative pt-16">
              <span
                className="absolute left-0 top-0 grid size-12 place-items-center rounded-2xl font-display text-sm font-extrabold text-primary-foreground shadow-[var(--shadow-lift)]"
                style={{ background: "var(--gradient-brand)" }}
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="card-base card-hover h-full p-5">
                <p className="eyebrow text-primary">{item.date}</p>
                <h3 className="mt-2 text-base font-extrabold text-card-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Mobile / tablet: compact stepped list */}
        <ol className="grid gap-4 lg:hidden">
          {timeline.map((item, index) => (
            <li key={item.id} className="card-base card-hover flex gap-4 p-5">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-xl font-display text-xs font-extrabold text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="eyebrow text-primary">{item.date}</p>
                <h3 className="mt-1.5 text-base font-extrabold text-card-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
