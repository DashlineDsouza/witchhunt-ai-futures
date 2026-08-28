import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { avatarGradient, initials } from "@/lib/avatar";
import type { Winner } from "@/types";

const groups: { id: Winner["award"]; label: string; icon: string }[] = [
  { id: "winner", label: "Winners", icon: "trophy" },
  { id: "runner-up", label: "Runners-Up", icon: "medal" },
  { id: "special-mention", label: "Special Mentions", icon: "star" },
];

function WinnerCard({ winner }: { winner: Winner }) {
  return (
    <li className="card-base card-hover overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        {winner.image ? (
          <img
            src={winner.image}
            alt={`Team ${winner.teamName}`}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div
            className="grid size-full place-items-center font-display text-3xl font-extrabold text-primary-foreground"
            style={{ background: avatarGradient(winner.teamName) }}
            aria-hidden="true"
          >
            {initials(winner.teamName)}
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-extrabold capitalize text-card-foreground">
          {winner.teamName}
        </h3>
        <p className="mt-1 text-sm font-semibold text-primary">{winner.theme}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {winner.members.map((member) => (
            <li
              key={member}
              className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground"
            >
              {member}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function WinnersSection({ winners }: { winners: Winner[] }) {
  const [active, setActive] = useState<Winner["award"]>("winner");

  const grouped = useMemo(
    () => winners.filter((winner) => winner.award === active),
    [winners, active],
  );

  return (
    <section id="winners" className="section-pad bg-secondary/40">
      <div className="shell">
        <SectionHeading
          eyebrow="Results"
          title="Meet the Champions"
          subtitle="16 teams recognised across four themes for solutions that move from prototype to real impact."
        />

        <div
          className="mb-9 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Award categories"
        >
          {groups.map((group) => {
            const isActive = group.id === active;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(group.id)}
                className={[
                  "btn-base",
                  isActive ? "btn-brand" : "btn-outline",
                  "text-sm",
                ].join(" ")}
              >
                <Icon name={group.icon} className="size-4" />
                {group.label}
              </button>
            );
          })}
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {grouped.map((winner) => (
            <WinnerCard key={winner.id} winner={winner} />
          ))}
        </ul>
      </div>
    </section>
  );
}
