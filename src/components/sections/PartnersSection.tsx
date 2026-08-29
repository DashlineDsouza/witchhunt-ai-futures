import { SectionHeading } from "@/components/ui/SectionHeading";
import { avatarGradient, initials } from "@/lib/avatar";
import type { Partner } from "@/types";

export function PartnersSection({ partners }: { partners: Partner[] }) {
  return (
    <section id="partners" className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="Partners"
          title="Powered by Our Partners"
          subtitle="Organizations championing women in technology and AI for social impact."
        />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {partners.map((partner) => {
            const inner = (
              <>
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                    className="mx-auto h-12 object-contain"
                  />
                ) : (
                  <span
                    className="mx-auto grid size-12 place-items-center rounded-xl font-display text-sm font-extrabold text-primary-foreground"
                    style={{ background: avatarGradient(partner.name) }}
                    aria-hidden="true"
                  >
                    {initials(partner.name)}
                  </span>
                )}
                <span className="mt-4 block text-sm font-extrabold text-card-foreground">
                  {partner.name}
                </span>
                <span className="mt-1 block text-xs font-semibold text-muted-foreground">
                  {partner.type}
                </span>
              </>
            );
            return (
              <li key={partner.id} className="card-base card-hover p-5 text-center">
                {partner.website ? (
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="block"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
