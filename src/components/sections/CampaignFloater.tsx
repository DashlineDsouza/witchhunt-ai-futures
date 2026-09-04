import { ArrowUpRight, Heart, X } from "lucide-react";
import { useState } from "react";
import type { Campaign } from "@/types";

/**
 * Dismissible campaign panel, controlled entirely from data.
 * Closing it leaves a small round button behind so the campaign is never lost.
 */
export function CampaignFloater({ campaign }: { campaign: Campaign }) {
  const [dismissed, setDismissed] = useState(false);
  if (!campaign.enabled) return null;

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setDismissed(false)}
        aria-label={`Show ${campaign.label}`}
        title={campaign.label}
        className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full text-primary-foreground shadow-lg transition-transform hover:scale-105"
        style={{ background: "var(--gradient-brand)" }}
      >
        <Heart className="size-5" aria-hidden="true" />
      </button>
    );
  }

  return (
    <aside className="fixed bottom-5 right-5 z-40 w-64 rounded-2xl border border-border bg-card p-4 shadow-lg">
      <div className="flex items-start justify-between gap-2">
        <p className="eyebrow text-primary">{campaign.label}</p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide campaign"
          className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-1.5 text-sm font-semibold text-card-foreground">{campaign.tagline}</p>
      <a
        href={campaign.url}
        target="_blank"
        rel="noreferrer noopener"
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary"
      >
        {campaign.ctaLabel}
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    </aside>
  );
}
