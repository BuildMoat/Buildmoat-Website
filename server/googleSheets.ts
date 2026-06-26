import { google } from 'googleapis';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-sheet',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Google Sheet not connected');
  }
  return accessToken;
}

async function getUncachableGoogleSheetClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.sheets({ version: 'v4', auth: oauth2Client });
}

export async function appendToWaitlistSheet(
  email: string, 
  source: string, 
  name?: string, 
  company?: string
): Promise<void> {
  try {
    const sheets = await getUncachableGoogleSheetClient();
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;
    
    if (!spreadsheetId) {
      console.log('GOOGLE_SHEET_ID not configured, skipping sheet append');
      return;
    }

    const timestamp = new Date().toISOString();
    
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Sheet1!A:E',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[email, name || '', company || '', source, timestamp]]
      }
    });

    console.log(`Added ${email} to Google Sheet waitlist`);
  } catch (error) {
    console.error('Failed to append to Google Sheet:', error);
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
  try {
    const sheets = await getUncachableGoogleSheetClient();
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    if (!spreadsheetId) {
      console.log('GOOGLE_SHEET_ID not configured, skipping sheet append');
      return;
    }

    const timestamp = new Date().toISOString();

    // Ensure "Demo Requests" sheet tab exists
    const meta = await sheets.spreadsheets.get({ spreadsheetId });
    const tabExists = meta.data.sheets?.some(
      (s: any) => s.properties?.title === 'Demo Requests'
    );
    if (!tabExists) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [{ addSheet: { properties: { title: 'Demo Requests' } } }]
        }
      });
    }

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Demo Requests!A:K',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          `${data.firstName} ${data.lastName}`,
          data.email,
          data.jobRole,
          data.company,
          data.subSector,
          data.companySize,
          data.phone || '',
          data.challenges?.join(', ') || '',
          data.howFound || '',
          'Book a Demo',
          timestamp,
        ]]
      }
    });

    console.log(`Added demo request from ${data.email} to Google Sheet`);
  } catch (error) {
    console.error('Failed to append demo request to Google Sheet:', error);
  }
}
