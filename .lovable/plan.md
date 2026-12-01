# Past Editions Archive Redesign

## Scope

- Redesign `/editions` and `/editions/$year` only. Do not change the homepage, its current sections, or the navbar.
- Keep the existing WitchHunt colors, typography, and shared design tokens; do not generate or add photos.
- Preserve the current archive navigation and existing 2025 edition content. The 2026 edition appears in the archive only after its status is `previous` and its final results are verified.

## Content to carry into an edition archive

For 2026, preserve the edition name and year, final theme, a short retrospective, verified participation and outcome numbers, the four challenge tracks, final milestones, prize details, winning teams and project summaries, event photographs or recordings, participant/mentor quotes, and partner acknowledgements. Exclude live registration, countdowns, current-edition calls to action, and unverified or conflicting metrics and dates. The existing public project-gallery pattern of award labels, team/project entries, and category grouping informs the results section [HackMIT Project Gallery](https://hackmit.devpost.com/project-gallery); category-based discovery also appears in [StormHacks Project Gallery](https://stormhacks2026.devpost.com/project-gallery).

## Page structure and placeholder decisions

1. **Archive index (`/editions`)** — a clear “Past Editions” introduction, then edition cards ordered newest first. Each card shows year/name, theme, verified one-line outcome, a small metric row, a reserved cover-image area, and a direct “View edition” link. The existing 2025 archive remains visible; 2026 is added only after completion.
2. **Edition detail (`/editions/$year`)** — a restrained editorial cover with edition name, theme, date/location, and a wide 16:9 image/video placeholder; a compact verified-stats strip; four theme summaries; award-grouped winners; a short milestone timeline; then media, participant voices, recordings, and partner credits when that edition has those materials.
3. **Media placeholders** — the cover uses one wide 16:9 frame with a simple image/video icon; winner/project cards keep their existing reserved image area and branded fallback; an optional event gallery uses consistent 3:2 image frames; quote cards reserve a 16:9 photo/video frame. Text-only areas such as themes, dates, and statistics get no decorative image placeholders.

## Technical approach

- Keep archive-specific presentation changes in the two archive route files; reuse existing typed edition and winner data, icons, and semantic style tokens.
- Do not alter source content used by the current homepage. Do not promote the current 2026 edition into the archive before its status and results are final.
- Give optional archive sections a clean empty state or omit them when that edition has no content; retain unique page metadata for both routes.
- Validate archive navigation, edition links, mobile/desktop layout, and runtime/build diagnostics.