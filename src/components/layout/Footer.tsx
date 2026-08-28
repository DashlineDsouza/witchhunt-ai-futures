import { Icon } from "@/components/ui/Icon";
import { navItems } from "@/components/layout/Navbar";
import type { SiteInfo } from "@/types";

interface FooterProps {
  info: SiteInfo;
  hackathonName: string;
}

export function Footer({ info, hackathonName }: FooterProps) {
  return (
    <footer className="surface-ink">
      <div className="shell px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-extrabold">{hackathonName}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-on-ink-muted">
              A women-led AI hackathon by {info.organisation}, building solutions for Education,
              Climate Action, Health and Smart Cities.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {info.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid size-11 place-items-center rounded-full border border-white/20 text-on-ink transition-colors hover:bg-white/10"
                >
                  <Icon name={social.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="eyebrow mb-4 text-brand-pink">Explore</h3>
            <ul className="grid gap-2.5 text-sm text-on-ink-muted">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="transition-colors hover:text-on-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow mb-4 text-brand-pink">Get in touch</h3>
            <ul className="grid gap-2.5 text-sm text-on-ink-muted">
              <li>
                <a
                  href={`mailto:${info.supportEmail}`}
                  className="transition-colors hover:text-on-ink"
                >
                  {info.supportEmail}
                </a>
              </li>
              <li>
                <a
                  href={info.organisationUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-on-ink"
                >
                  {info.organisation}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 text-sm text-on-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {info.organisation}. All rights reserved.
          </p>
          <p className="font-semibold text-on-ink">{info.credit}</p>
        </div>
        <p className="mt-2 text-xs text-on-ink-muted">{info.creditNote}</p>
      </div>
    </footer>
  );
}
