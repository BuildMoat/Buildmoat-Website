type SMFDiagnosticSheetData = {
  firstName: string;
  lastName: string;
  workEmail: string;
  firmName: string;
  jobTitle: string;
  phone?: string;
  smfRole: string;
  targetPipeline: string;
  totalScore: number;
  exposureTier: string;
  q1Label: string; q2Label: string; q3Label: string;
  q4Label: string; q5Label: string; q6Label: string;
};

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;
const SERVICE_ACCOUNT_JSON = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;

// Optional integration: with either variable missing, forms work as normal and
// nothing is sent to Google. The sheet must be shared with the service account.
const sheetsConfigured = Boolean(SPREADSHEET_ID && SERVICE_ACCOUNT_JSON);

export const sheetsApi = {
  async request(path: string, options: { method: string; body?: string; headers?: Record<string, string> }): Promise<Response> {
    // Loaded on demand because googleapis is large and usually not needed.
    const { google } = await import("googleapis");
    let credentials;
    try {
      credentials = JSON.parse(SERVICE_ACCOUNT_JSON!);
    } catch {
      // Do not surface the parse error: it can quote part of the secret.
      throw new Error("GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON");
    }
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const token = await auth.getAccessToken();
    return fetch(`https://sheets.googleapis.com${path}`, {
      ...options,
      headers: { ...options.headers, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(10_000),
    });
  },
};

export async function appendToSMFDiagnosticSheet(data: SMFDiagnosticSheetData): Promise<void> {
  if (!sheetsConfigured) {
    console.log("Google Sheets not configured, skipping SMF diagnostic sheet append");
    return;
  }
  try {
    const metaRes = await sheetsApi.request(`/v4/spreadsheets/${SPREADSHEET_ID}`, { method: "GET" });
    if (!metaRes.ok) throw new Error(`Could not fetch spreadsheet metadata: ${metaRes.status}`);
    const meta = await metaRes.json() as { sheets?: { properties?: { title?: string } }[] };

    const tabName = "SMF Diagnostic";
    const tabExists = meta.sheets?.some((s) => s.properties?.title === tabName);
    if (!tabExists) {
      const addRes = await sheetsApi.request(`/v4/spreadsheets/${SPREADSHEET_ID}:batchUpdate`, {
        method: "POST",
        body: JSON.stringify({ requests: [{ addSheet: { properties: { title: tabName } } }] }),
        headers: { "Content-Type": "application/json" },
      });
      if (!addRes.ok) throw new Error(`Could not create ${tabName} tab: ${addRes.status}`);
    }

    const timestamp = new Date().toISOString();
    const row = [
      `${data.firstName} ${data.lastName}`,
      data.workEmail,
      data.firmName,
      data.jobTitle,
      data.phone || "",
      data.smfRole,
      data.targetPipeline,
      data.totalScore,
      data.exposureTier,
      data.q1Label, data.q2Label, data.q3Label,
      data.q4Label, data.q5Label, data.q6Label,
      timestamp,
    ];

    const appendRes = await sheetsApi.request(
      `/v4/spreadsheets/${SPREADSHEET_ID}/values/SMF%20Diagnostic!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
      { method: "POST", body: JSON.stringify({ values: [row] }), headers: { "Content-Type": "application/json" } }
    );
    if (!appendRes.ok) {
      const err = await appendRes.text();
      throw new Error(`Sheets append error ${appendRes.status}: ${err}`);
    }
    console.log(`Added SMF diagnostic lead ${data.workEmail} to Google Sheet`);
  } catch (error) {
    console.error("Failed to append SMF diagnostic to Google Sheet:", error);
  }
}

export async function appendToWaitlistSheet(
  email: string,
  source: string,
  name?: string,
  company?: string
): Promise<void> {
  if (!sheetsConfigured) {
    console.log("Google Sheets not configured, skipping sheet append");
    return;
  }
  try {
    const timestamp = new Date().toISOString();
    const response = await sheetsApi.request(
      // Public form values must remain literal text, never spreadsheet formulas.
      `/v4/spreadsheets/${SPREADSHEET_ID}/values/Sheet1!A:E:append?valueInputOption=RAW`,
      {
        method: "POST",
        body: JSON.stringify({ values: [[email, name || "", company || "", source, timestamp]] }),
        headers: { "Content-Type": "application/json" },
      }
    );
    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Sheets API error ${response.status}: ${err}`);
    }
    console.log(`Added ${email} to Google Sheet waitlist`);
  } catch (error) {
    console.error("Failed to append to Google Sheet:", error);
  }
}

export async function appendToDemoRequestSheet(data: {
  firstName: string;
  lastName: string;
  jobRole: string;
  email: string;
  phone?: string | null;
  company: string;
  subSector: string;
  companySize: string;
  challenges?: string[] | null;
  howFound?: string | null;
}): Promise<void> {
  if (!sheetsConfigured) {
    console.log("Google Sheets not configured, skipping sheet append");
    return;
  }
  try {
    const timestamp = new Date().toISOString();

    // Ensure "Demo Requests" tab exists — get spreadsheet metadata first
    const metaRes = await sheetsApi.request(
      `/v4/spreadsheets/${SPREADSHEET_ID}`,
      { method: "GET" }
    );
    if (!metaRes.ok) throw new Error(`Could not fetch spreadsheet metadata: ${metaRes.status}`);
    const meta = await metaRes.json() as { sheets?: { properties?: { title?: string } }[] };

    const tabExists = meta.sheets?.some((s) => s.properties?.title === "Demo Requests");
    if (!tabExists) {
      const addRes = await sheetsApi.request(
        `/v4/spreadsheets/${SPREADSHEET_ID}:batchUpdate`,
        {
          method: "POST",
          body: JSON.stringify({ requests: [{ addSheet: { properties: { title: "Demo Requests" } } }] }),
          headers: { "Content-Type": "application/json" },
        }
      );
      if (!addRes.ok) throw new Error(`Could not create Demo Requests tab: ${addRes.status}`);
    }

    // Append the row
    const row = [
      `${data.firstName} ${data.lastName}`,
      data.email,
      data.jobRole,
      data.company,
      data.subSector,
      data.companySize,
      data.phone || "",
      data.challenges?.join(", ") || "",
      data.howFound || "",
      "Book a Demo",
      timestamp,
    ];

    const appendRes = await sheetsApi.request(
      `/v4/spreadsheets/${SPREADSHEET_ID}/values/Demo%20Requests!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
      {
        method: "POST",
        body: JSON.stringify({ values: [row] }),
        headers: { "Content-Type": "application/json" },
      }
    );
    if (!appendRes.ok) {
      const err = await appendRes.text();
      throw new Error(`Sheets append error ${appendRes.status}: ${err}`);
    }
    console.log(`Added demo request from ${data.email} to Google Sheet`);
  } catch (error) {
    console.error("Failed to append demo request to Google Sheet:", error);
  }
}
