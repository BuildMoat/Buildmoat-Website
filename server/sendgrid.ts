import sgMailBase from '@sendgrid/mail';

// Type assertion to access MailService constructor
// The library exports it but TypeScript typing doesn't expose it directly
type SendGridModule = typeof sgMailBase & {
  MailService: new () => typeof sgMailBase;
};

const sgMail = sgMailBase as unknown as SendGridModule;

async function getCredentials() {
  // Prioritize environment variables for API key
  const envApiKey = process.env.BUILDMOAT_API_KEY || process.env.SENDGRID_API_KEY;
  const fromEmail = process.env.SENDGRID_FROM_EMAIL || 'hello@buildmoat.co.uk';

  if (envApiKey) {
    console.log('Using SendGrid API key from environment variables');
    return { apiKey: envApiKey, email: fromEmail };
  }

  throw new Error('SendGrid API key not found. Set BUILDMOAT_API_KEY or SENDGRID_API_KEY.');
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
