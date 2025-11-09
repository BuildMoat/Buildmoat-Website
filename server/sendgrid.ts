import sgMailBase from '@sendgrid/mail';

// Type assertion to access MailService constructor
// The library exports it but TypeScript typing doesn't expose it directly
type SendGridModule = typeof sgMailBase & {
  MailService: new () => typeof sgMailBase;
};

const sgMail = sgMailBase as unknown as SendGridModule;

async function getCredentials() {
  // Validate required environment variables
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  
  if (!hostname) {
    throw new Error('REPLIT_CONNECTORS_HOSTNAME environment variable is not set. SendGrid connector may not be properly configured.');
  }

  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  const response = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=sendgrid',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch SendGrid credentials: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const connectionSettings = data.items?.[0];

  if (!connectionSettings || !connectionSettings.settings?.api_key || !connectionSettings.settings?.from_email) {
    throw new Error('SendGrid connection not properly configured. Please set up the SendGrid connector in Replit.');
  }

  return {
    apiKey: connectionSettings.settings.api_key, 
    email: connectionSettings.settings.from_email
  };
}

// WARNING: Never cache the result of this function.
// Access tokens expire, so this must be called fresh for each email send.
// Always call this function again to get fresh credentials and a new client instance.
export async function getUncachableSendGridClient() {
  const {apiKey, email} = await getCredentials();
  
  // Create a fresh MailService instance per request to avoid race conditions
  // This ensures each request has isolated state and doesn't share API keys
  const client = new sgMail.MailService();
  client.setApiKey(apiKey);
  
  return {
    client,
    fromEmail: email
  };
}
