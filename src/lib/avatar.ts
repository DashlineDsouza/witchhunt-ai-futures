/** Presentation helpers for people/teams without a photo yet. */

export function initials(name: string): string {
  return name
    .replace(/[^\p{L}\s]/gu, " ")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

/** Stable per-name gradient built from brand tokens. */
export function avatarGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) % 360;
  const variants = [
    "linear-gradient(135deg, var(--brand), var(--brand-pink))",
    "linear-gradient(135deg, var(--brand-pink), var(--brand-orange))",
    "linear-gradient(135deg, var(--ink-soft), var(--brand))",
    "linear-gradient(135deg, var(--brand), var(--brand-orange))",
  ];
  return variants[hash % variants.length] as string;
}
