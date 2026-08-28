import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import type { Track } from "@/types";

export function TracksSection({ tracks }: { tracks: Track[] }) {
  return (
    <section id="tracks" className="section-pad bg-secondary/40">
      <div className="shell">
        <SectionHeading
          eyebrow="Themes"
          title="Choose Your Track"
          subtitle="Four problem spaces where AI can create measurable social impact across India."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((track, index) => (
            <li key={track.id} className="card-base card-hover flex flex-col p-6">
              <div className="mb-5 flex items-center justify-between">
                <span
                  className="grid size-12 place-items-center rounded-2xl text-primary-foreground"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <Icon name={track.icon} className="size-6" />
                </span>
                <span className="font-display text-sm font-extrabold text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-card-foreground">{track.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {track.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
