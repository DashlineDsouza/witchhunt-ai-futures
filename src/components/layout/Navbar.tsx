import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface NavbarProps {
  brandName: string;
  ctaLabel: string;
  onCtaClick: () => void;
  ctaDisabled?: boolean;
  registrationState?: "open" | "closed" | "coming-soon";
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

// Kept for the existing footer's Explore links; the footer itself is unchanged.
export const navItems: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "tracks", label: "Tracks", href: "#tracks" },
  { id: "roadmap", label: "Roadmap", href: "#roadmap" },
  { id: "awards", label: "Awards", href: "#awards" },
  { id: "winners", label: "Winners", href: "#winners" },
  { id: "team", label: "Team", href: "#team" },
  { id: "faqs", label: "FAQs", href: "#faqs" },
  { id: "contribute", label: "Contribute", href: "#contribute" },
];

const hackathonLinks = [
  { label: "Tracks & Themes", href: "#tracks" },
  { label: "Event Roadmap", href: "#roadmap" },
  { label: "Awards & Recognition", href: "#awards" },
  { label: "Winners / Results", href: "#winners" },
  { label: "FAQs", href: "#faqs" },
  { label: "Resources / Bootcamp Recordings", href: "#recordings" },
];

const communityLinks = [
  { label: "Team", href: "#team" },
  { label: "Mentors", href: "#contribute" },
  { label: "Volunteers", href: "#contribute" },
  { label: "Contribute", href: "#contribute" },
  { label: "Partners & Collaborators", href: "#partners" },
];

function NavDropdown({
  label,
  links,
  mobile = false,
  onSelect,
}: {
  label: string;
  links: typeof hackathonLinks;
  mobile?: boolean;
  onSelect?: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (mobile) {
    return (
      <li>
        <button
          type="button"
          className="flex min-h-11 w-full items-center justify-between rounded-md px-3 text-left text-sm font-bold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {label}
          <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} aria-hidden="true" />
        </button>
        {expanded ? (
          <ul className="grid gap-0.5 pb-1 pl-3 pt-1">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={onSelect}
                  className="flex min-h-10 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </li>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-10 gap-1.5 px-3 text-[0.8125rem] font-bold text-muted-foreground hover:bg-secondary hover:text-primary data-[state=open]:bg-secondary data-[state=open]:text-primary"
        >
          {label}
          <ChevronDown className="size-3.5 transition-transform duration-200 [[data-state=open]>&]:rotate-180" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" sideOffset={9} className="w-64 rounded-lg border-border/80 p-1.5 shadow-lg">
        {links.map((item) => (
          <DropdownMenuItem key={item.label} asChild className="min-h-10 cursor-pointer rounded-md px-3 text-sm font-semibold">
            <a href={item.href}>{item.label}</a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function RegistrationButton({
  label,
  onClick,
  disabled,
  state,
  mobile = false,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean | undefined;
  state?: "open" | "closed" | "coming-soon";
  mobile?: boolean;
}) {
  const stateLabel = state === "open" ? "Register Now" : state === "coming-soon" ? "Registration Opens Soon" : "Registration Closed";
  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={disabled ?? false}
      aria-label={stateLabel}
      className={cn(
        "btn-base btn-brand border-0",
        mobile ? "min-h-11 w-full" : "hidden min-h-11 px-5 sm:inline-flex",
      )}
    >
      {stateLabel || label}
    </Button>
  );
}

export function Navbar({ brandName, ctaLabel, onCtaClick, ctaDisabled, registrationState = "closed" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-all duration-300",
        scrolled || mobileOpen
          ? "border-border/70 bg-background/95 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-background/75 backdrop-blur-md",
      )}
    >
      <nav aria-label="Main navigation" className="shell flex min-h-[4.5rem] items-center justify-between gap-3 px-5 md:min-h-[5rem] md:px-8">
        <a
          href="#top"
          onClick={closeMobile}
          className="flex shrink-0 items-center gap-2.5 rounded-sm font-display font-extrabold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${brandName}, back to top`}
        >
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-sm text-primary-foreground" aria-hidden="true">
            WH
          </span>
          <span className="text-base sm:text-lg">{brandName}</span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          <li>
            <a href="#about" className="flex min-h-10 items-center rounded-md px-3 text-[0.8125rem] font-bold text-muted-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              About
            </a>
          </li>
          <li><NavDropdown label="Hackathon" links={hackathonLinks} /></li>
          <li><NavDropdown label="Community" links={communityLinks} /></li>
          <li>
            <Link to="/editions" className="flex min-h-10 items-center rounded-md px-3 text-[0.8125rem] font-bold text-muted-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Past Editions
            </Link>
          </li>
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <RegistrationButton label={ctaLabel} onClick={onCtaClick} disabled={ctaDisabled} state={registrationState} />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setMobileOpen((value) => !value)}
            className="size-11 border-border bg-background text-foreground lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-main-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {mobileOpen ? (
        <div id="mobile-main-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background px-5 pb-6 pt-3 lg:hidden">
          <ul className="grid gap-0.5">
            <li>
              <a href="#about" onClick={closeMobile} className="flex min-h-11 items-center rounded-md px-3 text-sm font-bold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                About
              </a>
            </li>
            <NavDropdown label="Hackathon" links={hackathonLinks} mobile onSelect={closeMobile} />
            <NavDropdown label="Community" links={communityLinks} mobile onSelect={closeMobile} />
            <li>
              <Link to="/editions" onClick={closeMobile} className="flex min-h-11 items-center rounded-md px-3 text-sm font-bold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Past Editions
              </Link>
            </li>
          </ul>
          <div className="pt-4">
            <RegistrationButton label={ctaLabel} onClick={() => { closeMobile(); onCtaClick(); }} disabled={ctaDisabled} state={registrationState} mobile />
          </div>
        </div>
      ) : null}
    </header>
  );
}