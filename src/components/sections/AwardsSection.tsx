import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import type { PrizeSummary } from "@/types";

export function AwardsSection({ prizes }: { prizes: PrizeSummary }) {
  return (
    <section id="awards" className="section-pad surface-ink">
      <div className="shell">
        <SectionHeading
          tone="ink"
          eyebrow="Awards"
          title="Rewards & Recognition"
          subtitle={prizes.note}
        />

        <div className="card-glass mx-auto mb-10 max-w-md px-8 py-7 text-center">
          <p className="eyebrow justify-center text-brand-pink">Total Prize Pool</p>
          <p className="mt-2 font-display text-4xl font-extrabold md:text-5xl">
            {prizes.totalPool}
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-3">
          {prizes.prizes.map((prize) => (
            <li key={prize.id} className="card-glass p-6 text-center">
              <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-white/10 text-gold">
                <Icon name={prize.icon} className="size-6" />
              </span>
              <h3 className="text-lg font-extrabold">{prize.title}</h3>
              <p className="mt-3 font-display text-3xl font-extrabold text-gold">
                {prize.amount}
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-on-ink-muted">
                {prize.per}
              </p>
              <p className="mt-4 border-t border-white/12 pt-4 text-sm text-on-ink-muted">
                {prize.detail}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm text-on-ink-muted">{prizes.footnote}</p>
      </div>
    </section>
  );
}
