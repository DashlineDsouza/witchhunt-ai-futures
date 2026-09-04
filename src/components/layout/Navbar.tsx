import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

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

interface NavbarProps {
  brandName: string;
  ctaLabel: string;
  onCtaClick: () => void;
  ctaDisabled?: boolean;
}

export function Navbar({ brandName, ctaLabel, onCtaClick, ctaDisabled }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-border/70 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent",
      ].join(" ")}
    >
      <nav className="shell flex items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-display font-extrabold">
          <span
            className="grid size-9 place-items-center rounded-xl text-sm text-primary-foreground"
            style={{ background: "var(--gradient-brand)" }}
            aria-hidden="true"
          >
            WH
          </span>
          <span className="text-lg tracking-tight">{brandName}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              to="/editions"
              className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              Past Editions
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCtaClick}
            disabled={ctaDisabled}
            className="btn-base btn-brand hidden sm:inline-flex"
          >
            {ctaLabel}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-xl border border-border text-foreground lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden">
          <ul className="grid gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/editions"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Past Editions
              </Link>
            </li>
          </ul>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onCtaClick();
            }}
            disabled={ctaDisabled}
            className="btn-base btn-brand mt-4 w-full"
          >
            {ctaLabel}
          </button>
        </div>
      ) : null}
    </header>
  );
}
