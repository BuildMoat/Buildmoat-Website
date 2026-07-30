import { ReplitConnectors } from "@replit/connectors-sdk";

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;

async function getConnector() {
  return new ReplitConnectors();
}

export async function appendToWaitlistSheet(
  email: string,
  source: string,
  name?: string,
  company?: string
): Promise<void> {
  if (!SPREADSHEET_ID) {
    console.log("GOOGLE_SHEET_ID not configured, skipping sheet append");
    return;
  }
  try {
    const connectors = await getConnector();
    const timestamp = new Date().toISOString();
    const response = await connectors.proxy(
      "google-sheet",
      `/v4/spreadsheets/${SPREADSHEET_ID}/values/Sheet1!A:E:append?valueInputOption=USER_ENTERED`,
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
  if (!SPREADSHEET_ID) {
    console.log("GOOGLE_SHEET_ID not configured, skipping sheet append");
    return;
  }
  try {
    const connectors = await getConnector();
    const timestamp = new Date().toISOString();

    // Ensure "Demo Requests" tab exists — get spreadsheet metadata first
    const metaRes = await connectors.proxy(
      "google-sheet",
      `/v4/spreadsheets/${SPREADSHEET_ID}`,
      { method: "GET" }
    );
    if (!metaRes.ok) throw new Error(`Could not fetch spreadsheet metadata: ${metaRes.status}`);
    const meta = await metaRes.json() as { sheets?: { properties?: { title?: string } }[] };

    const tabExists = meta.sheets?.some((s) => s.properties?.title === "Demo Requests");
    if (!tabExists) {
      const addRes = await connectors.proxy(
        "google-sheet",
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

    const appendRes = await connectors.proxy(
      "google-sheet",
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
