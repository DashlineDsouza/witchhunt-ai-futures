# Managing the website content from an Excel sheet

The website reads its content from one Excel workbook (stored in OneDrive or
SharePoint) through the Microsoft Graph API. Until the workbook is connected,
the site serves the content files in `src/data/` — so nothing breaks.

## 1. Register an app in Azure (one time)

1. Azure Portal → Microsoft Entra ID → App registrations → New registration.
2. Certificates & secrets → New client secret → copy the value.
3. API permissions → Microsoft Graph → **Application permissions** →
   `Files.Read.All` (OneDrive) or `Sites.Read.All` (SharePoint library) →
   **Grant admin consent**.

## 2. Environment variables (the only place keys live)

Set these on the server that hosts the site (never in the code):

| Variable | Meaning |
| --- | --- |
| `GRAPH_TENANT_ID` | Directory (tenant) ID |
| `GRAPH_CLIENT_ID` | Application (client) ID |
| `GRAPH_CLIENT_SECRET` | Client secret value |
| `EXCEL_DRIVE_ID` | Drive that holds the workbook |
| `EXCEL_ITEM_ID` | `driveItem` ID of the `.xlsx` file |

Find the IDs with:
`GET https://graph.microsoft.com/v1.0/sites/{site-id}/drives`
and
`GET https://graph.microsoft.com/v1.0/drives/{drive-id}/root/children`

## 3. Workbook layout

Each sheet needs a **named Excel table** (select the range → Insert → Table →
rename it in Table Design). Table names must match exactly:

### Table `Hackathons`
`Id | Year | Name | Theme | Headline | HighlightedWords | Description | Status |
StatusNote | FinalEventDate | EventLocation | RegistrationDeadline | HeroImage |
HeroVideoUrl | OutcomeSummary`

- `Status` = `current` for the live edition, `previous` for archived ones.
- Only one row should be `current`. Changing that one cell each year moves last
  year's edition into the archive at `/editions` automatically.
- `HeroImage` / `HeroVideoUrl` = a full public URL (e.g. an image uploaded to
  your GoDaddy hosting: `https://yourdomain.org/images/hero.jpg`).

### Table `Team`
`Id | Name | Role | Image | LinkedIn`

### Table `Winners`
`Id | TeamName | Theme | Members | Image | Rank | Award | Year`

- `Members` = names separated by `|` (or commas).
- `Award` = `winner`, `runner-up` or `special-mention`.
- `Year` matches the edition year, so the archive page shows the right teams.

## 4. Where the code lives

| File | Purpose |
| --- | --- |
| `src/lib/excel.server.ts` | Graph token + reads a named Excel table. **The only file that talks to Microsoft.** |
| `src/lib/content.functions.ts` | Converts Excel rows into the site's content shapes; falls back to `src/data/` |
| `src/services/hackathonService.ts` | Local/default content (fallback + everything not yet in Excel) |

To move another section (tracks, timeline, FAQs, partners…) into Excel later,
add a table, a mapper function in `src/lib/content.functions.ts`, and read it in
`getHomeContent` — no component changes needed.

## 5. Hosting note (GoDaddy)

The client secret must stay on a server, so the site needs Node.js hosting
(GoDaddy VPS / Deluxe cPanel with Node, or any Node host) — plain shared static
hosting cannot keep secrets or call Graph safely.

If only static hosting is available, the alternative is a scheduled export:
run the same Graph read on a machine you control, write the result to a JSON
file, and upload it — the site then reads that JSON instead of Graph.
