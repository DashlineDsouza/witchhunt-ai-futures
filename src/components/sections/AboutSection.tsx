import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import type { AboutContent } from "@/types";

export function AboutSection({ about }: { about: AboutContent }) {
  return (
    <section id="about" className="section-pad">
      <div className="shell">
        <SectionHeading eyebrow="The Mission" title={about.title} />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="grid gap-5">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-[1.75] text-muted-foreground md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {about.pillars.map((pillar) => (
              <li key={pillar.id} className="card-base card-hover p-6">
                <span
                  className="mb-4 grid size-11 place-items-center rounded-xl text-primary-foreground"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <Icon name={pillar.icon} className="size-5" />
                </span>
                <h3 className="text-base font-extrabold text-card-foreground">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
