import { Linkedin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { avatarGradient, initials } from "@/lib/avatar";
import type { TeamMember } from "@/types";

export function TeamSection({ team }: { team: TeamMember[] }) {
  return (
    <section id="team" className="section-pad bg-secondary/40">
      <div className="shell">
        <SectionHeading
          eyebrow="The People"
          title="Meet the Team"
          subtitle="The volunteers and leaders who make WitchHunt possible."
        />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {team.map((member) => (
            <li key={member.id} className="card-base card-hover p-5 text-center">
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="mx-auto size-20 rounded-full object-cover"
                />
              ) : (
                <div
                  className="mx-auto grid size-20 place-items-center rounded-full font-display text-xl font-extrabold text-primary-foreground"
                  style={{ background: avatarGradient(member.name) }}
                  aria-hidden="true"
                >
                  {initials(member.name)}
                </div>
              )}
              <h3 className="mt-4 text-sm font-extrabold text-card-foreground">{member.name}</h3>
              <p className="mt-1 text-xs font-semibold text-muted-foreground">{member.role}</p>
              {member.linkedin ? (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${member.name} on LinkedIn`}
                  className="mt-3 inline-grid size-8 place-items-center rounded-full border border-border text-primary transition-colors hover:bg-secondary"
                >
                  <Linkedin className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
