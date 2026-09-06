/**
 * The app's data entry point.
 *
 * The UI calls these server functions. They read the Excel workbook through
 * Microsoft Graph when it is configured, and otherwise return the local
 * content in src/data — so the site works before the workbook is connected.
 */
import { createServerFn } from "@tanstack/react-start";
import { hackathonService } from "@/services/hackathonService";
import type { Hackathon, TeamMember, Winner } from "@/types";

/** Home page content (current edition + everything the landing page renders). */
export const getHomeContent = createServerFn({ method: "GET" }).handler(async () => {
  const { readExcelTable } = await import("./excel.server");
  const local = await hackathonService.getHomePageContent();

  const [hackathonRows, teamRows, winnerRows] = await Promise.all([
    readExcelTable("Hackathons"),
    readExcelTable("Team"),
    readExcelTable("Winners"),
  ]);

  const excelHackathons = hackathonRows ? hackathonRows.map(toHackathon) : undefined;
  const current = excelHackathons?.find((item) => item.status === "current");
  const previous = excelHackathons?.filter((item) => item.status === "previous");

  return {
    ...local,
    hackathon: current ?? local.hackathon,
    previousHackathons: previous ?? local.previousHackathons,
    team: teamRows ? teamRows.map(toTeamMember) : local.team,
    winners: winnerRows ? winnerRows.map(toWinner) : local.winners,
  };
});

/** Every past edition, for the /editions archive. */
export const getPreviousEditions = createServerFn({ method: "GET" }).handler(async () => {
  const { readExcelTable } = await import("./excel.server");
  const rows = await readExcelTable("Hackathons");
  if (rows) {
    return rows.map(toHackathon).filter((item) => item.status === "previous");
  }
  return hackathonService.getPreviousHackathons();
});

/** One past edition plus its winning teams. */
export const getEdition = createServerFn({ method: "GET" })
  .inputValidator((data: { year: number }) => ({ year: Number(data.year) }))
  .handler(async ({ data }) => {
    const { readExcelTable } = await import("./excel.server");
    const [hackathonRows, winnerRows] = await Promise.all([
      readExcelTable("Hackathons"),
      readExcelTable("Winners"),
    ]);

    const editions = hackathonRows
      ? hackathonRows.map(toHackathon)
      : await hackathonService.getPreviousHackathons();
    const edition = editions.find((item) => item.year === data.year);
    if (!edition) return { edition: undefined, winners: [] as Winner[] };

    const allWinners = winnerRows ? winnerRows.map(toWinner) : await hackathonService.getWinners();
    const forYear = allWinners.filter((winner) => winner.year === data.year);

    return { edition, winners: forYear.length > 0 ? forYear : allWinners };
  });

/* ---------- Excel row → typed content mappers ---------- */

function toHackathon(row: Record<string, string>): Hackathon {
  const theme = row["Theme"];
  const highlighted = row["HighlightedWords"];
  const statusNote = row["StatusNote"];
  const finalEventDate = row["FinalEventDate"];
  const eventLocation = row["EventLocation"];
  const registrationDeadline = row["RegistrationDeadline"];
  const heroImage = row["HeroImage"];
  const heroVideoUrl = row["HeroVideoUrl"];
  const outcomeSummary = row["OutcomeSummary"];

  return {
    id: row["Id"] || row["Name"] || crypto.randomUUID(),
    year: Number(row["Year"] ?? 0),
    name: row["Name"] ?? "",
    headline: row["Headline"] ?? "",
    description: row["Description"] ?? "",
    status: (row["Status"] ?? "previous").toLowerCase() === "current" ? "current" : "previous",
    ...(theme ? { theme } : {}),
    ...(highlighted ? { highlightedWords: highlighted } : {}),
    ...(statusNote ? { statusNote } : {}),
    ...(finalEventDate ? { finalEventDate } : {}),
    ...(eventLocation ? { eventLocation } : {}),
    ...(registrationDeadline ? { registrationDeadline } : {}),
    ...(heroImage ? { heroImage } : {}),
    ...(heroVideoUrl ? { heroVideoUrl } : {}),
    ...(outcomeSummary ? { outcomeSummary } : {}),
  };
}

function toTeamMember(row: Record<string, string>): TeamMember {
  const image = row["Image"];
  const linkedin = row["LinkedIn"];
  return {
    id: row["Id"] || row["Name"] || crypto.randomUUID(),
    name: row["Name"] ?? "",
    role: row["Role"] ?? "",
    ...(image ? { image } : {}),
    ...(linkedin ? { linkedin } : {}),
  };
}

function toWinner(row: Record<string, string>): Winner {
  const award = (row["Award"] ?? "winner").toLowerCase();
  const image = row["Image"];
  const year = row["Year"] ? Number(row["Year"]) : undefined;
  return {
    id: row["Id"] || row["TeamName"] || crypto.randomUUID(),
    teamName: row["TeamName"] ?? "",
    theme: row["Theme"] ?? "",
    members: (row["Members"] ?? "")
      .split(/[|;,]/)
      .map((part) => part.trim())
      .filter(Boolean),
    rank: Number(row["Rank"] ?? 1),
    award: award === "runner-up" || award === "special-mention" ? award : "winner",
    ...(image ? { image } : {}),
    ...(year !== undefined && !Number.isNaN(year) ? { year } : {}),
  };
}
