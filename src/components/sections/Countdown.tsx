import { useEffect, useState } from "react";

interface CountdownProps {
  targetDate: string;
  className?: string;
}

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function diff(target: number): Remaining | null {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

/** Client-only countdown; renders nothing until mounted to avoid SSR mismatch. */
export function Countdown({ targetDate, className }: CountdownProps) {
  const target = new Date(targetDate).getTime();
  const [remaining, setRemaining] = useState<Remaining | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRemaining(diff(target));
    const id = window.setInterval(() => setRemaining(diff(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (!mounted || !remaining) return null;

  const units: { label: string; value: number }[] = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Minutes", value: remaining.minutes },
    { label: "Seconds", value: remaining.seconds },
  ];

  return (
    <div className={className}>
      <p className="eyebrow mb-4 tracking-[0.28em] text-on-ink-muted">The countdown begins</p>
      <ul className="flex flex-wrap items-stretch gap-3 sm:gap-4">
        {units.map((unit, index) => (
          <li key={unit.label} className="flex items-center gap-3 sm:gap-4">
            <div className="card-glass relative min-w-[5.75rem] overflow-hidden px-5 py-4 text-center sm:min-w-28 sm:px-7 sm:py-5">
              <span
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: "var(--gradient-brand)" }}
                aria-hidden="true"
              />
              <span className="gradient-text block font-display text-4xl font-extrabold tabular-nums leading-none sm:text-5xl">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="mt-2 block text-[0.6rem] font-bold uppercase tracking-[0.22em] text-on-ink-muted">
                {unit.label}
              </span>
            </div>
            {index < units.length - 1 ? (
              <span className="hidden text-brand-pink/70 sm:block" aria-hidden="true">
                <span className="block size-1 rounded-full bg-current" />
                <span className="mt-1.5 block size-1 rounded-full bg-current" />
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
