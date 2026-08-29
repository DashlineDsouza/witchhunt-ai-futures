import { Play } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SessionRecording } from "@/types";

export function RecordingsSection({ recordings }: { recordings: SessionRecording[] }) {
  return (
    <section id="recordings" className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="Resources"
          title="Bootcamp Recordings"
          subtitle="Catch up on every workshop — all sessions are free and open."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recordings.map((recording) => (
            <li key={recording.id}>
              <a
                href={recording.url}
                target="_blank"
                rel="noreferrer noopener"
                className="card-base card-hover group flex h-full flex-col p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-primary">{recording.week}</span>
                  <span className="grid size-10 place-items-center rounded-full bg-secondary text-primary transition-transform group-hover:scale-110">
                    <Play className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-4 text-base font-extrabold text-card-foreground">
                  {recording.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {recording.description}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
