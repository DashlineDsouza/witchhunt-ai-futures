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
      <p className="eyebrow mb-3 text-brand-pink">Countdown to Demo Day</p>
      <ul className="flex flex-wrap gap-2.5 sm:gap-3">
        {units.map((unit) => (
          <li key={unit.label} className="card-glass min-w-20 px-4 py-3 text-center">
            <span className="block font-display text-2xl font-extrabold tabular-nums md:text-3xl">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-on-ink-muted">
              {unit.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
