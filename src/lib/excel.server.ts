/**
 * Microsoft Graph → Excel reader (SERVER ONLY).
 *
 * This is the single place that talks to Microsoft. Nothing else in the app
 * knows the workbook exists. It reads named tables from one Excel workbook
 * stored in SharePoint / OneDrive and returns plain rows keyed by the header
 * names of the table.
 *
 * Required environment variables (add them as project secrets — never commit):
 *   GRAPH_TENANT_ID      Azure AD directory (tenant) ID
 *   GRAPH_CLIENT_ID      App registration (client) ID
 *   GRAPH_CLIENT_SECRET  App registration client secret
 *   EXCEL_DRIVE_ID       Drive that holds the workbook
 *   EXCEL_ITEM_ID        driveItem ID of the .xlsx file
 *
 * App registration needs the APPLICATION permission `Files.Read.All`
 * (or `Sites.Read.All` for SharePoint document libraries), admin consented.
 *
 * When any variable is missing, isExcelConfigured() is false and the app keeps
 * serving the local files in src/data — so the site never breaks.
 */

const GRAPH = "https://graph.microsoft.com/v1.0";

export type ExcelRow = Record<string, string>;

interface ExcelEnv {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  driveId: string;
  itemId: string;
}

function readEnv(): ExcelEnv | undefined {
  const tenantId = process.env["GRAPH_TENANT_ID"];
  const clientId = process.env["GRAPH_CLIENT_ID"];
  const clientSecret = process.env["GRAPH_CLIENT_SECRET"];
  const driveId = process.env["EXCEL_DRIVE_ID"];
  const itemId = process.env["EXCEL_ITEM_ID"];
  if (!tenantId || !clientId || !clientSecret || !driveId || !itemId) return undefined;
  return { tenantId, clientId, clientSecret, driveId, itemId };
}

export function isExcelConfigured(): boolean {
  return readEnv() !== undefined;
}

let cachedToken: { value: string; expiresAt: number } | undefined;

async function getAccessToken(env: ExcelEnv): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;

  const response = await fetch(
    `https://login.microsoftonline.com/${env.tenantId}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: env.clientId,
        client_secret: env.clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Graph token request failed: ${response.status} ${await response.text()}`);
  }

  const payload = (await response.json()) as { access_token: string; expires_in: number };
  cachedToken = {
    value: payload.access_token,
    expiresAt: Date.now() + payload.expires_in * 1000,
  };
  return cachedToken.value;
}

/**
 * Reads one named Excel table and returns its rows as objects keyed by the
 * (trimmed) header names, e.g. { id: "witchhunt-2-0", Year: "2026", ... }.
 * Returns undefined when the table is absent or Excel is not configured, so
 * callers can fall back to local content.
 */
export async function readExcelTable(tableName: string): Promise<ExcelRow[] | undefined> {
  const env = readEnv();
  if (!env) return undefined;

  try {
    const token = await getAccessToken(env);
    const base = `${GRAPH}/drives/${env.driveId}/items/${env.itemId}/workbook/tables/${encodeURIComponent(tableName)}`;
    const headers = { Authorization: `Bearer ${token}` };

    const [headerResponse, rowsResponse] = await Promise.all([
      fetch(`${base}/headerRowRange`, { headers }),
      fetch(`${base}/rows`, { headers }),
    ]);

    if (!headerResponse.ok || !rowsResponse.ok) {
      console.error(`Excel table "${tableName}" unavailable (${headerResponse.status}/${rowsResponse.status})`);
      return undefined;
    }

    const headerPayload = (await headerResponse.json()) as { values: unknown[][] };
    const rowsPayload = (await rowsResponse.json()) as { value: { values: unknown[][] }[] };

    const columns = (headerPayload.values[0] ?? []).map((value) => String(value ?? "").trim());

    return rowsPayload.value.map((row) => {
      const cells = row.values[0] ?? [];
      const record: ExcelRow = {};
      columns.forEach((column, index) => {
        if (column) record[column] = String(cells[index] ?? "").trim();
      });
      return record;
    });
  } catch (error) {
    console.error(`Excel read failed for table "${tableName}"`, error);
    return undefined;
  }
}

/** Splits a multi-value cell ("A | B | C" or "A, B, C") into a list. */
export function splitCell(value: string | undefined): string[] {
  if (!value) return [];
  const separator = value.includes("|") ? "|" : value.includes(";") ? ";" : ",";
  return value
    .split(separator)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function truthy(value: string | undefined): boolean {
  return ["yes", "true", "1", "y"].includes((value ?? "").toLowerCase());
}
