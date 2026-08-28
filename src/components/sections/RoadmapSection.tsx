import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TimelineItem } from "@/types";

export function RoadmapSection({ timeline }: { timeline: TimelineItem[] }) {
  return (
    <section id="roadmap" className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="Roadmap"
          title="The Journey, Stage by Stage"
          subtitle="From registration to demo day — every milestone in one place."
        />

        <ol className="relative mx-auto max-w-3xl">
          <span
            className="absolute left-[1.375rem] top-2 bottom-2 w-px md:left-1/2"
            style={{ background: "var(--gradient-brand)" }}
            aria-hidden="true"
          />
          {timeline.map((item, index) => (
            <li
              key={item.id}
              className={[
                "relative pb-8 pl-14 last:pb-0 md:w-1/2 md:pl-0",
                index % 2 === 0 ? "md:mr-auto md:pr-12 md:text-right" : "md:ml-auto md:pl-12",
              ].join(" ")}
            >
              <span
                className={[
                  "absolute left-4 top-1.5 grid size-4 place-items-center rounded-full ring-4 ring-background",
                  index % 2 === 0 ? "md:-right-2 md:left-auto" : "md:-left-2",
                ].join(" ")}
                style={{ background: "var(--gradient-brand)" }}
                aria-hidden="true"
              />
              <div className="card-base card-hover p-5">
                <p className="eyebrow text-primary">{item.date}</p>
                <h3 className="mt-2 text-base font-extrabold text-card-foreground">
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
