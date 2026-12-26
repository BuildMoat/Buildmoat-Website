const DEFAULT_SENDER = "hello@buildmoat.co.uk";

export interface EmailAttachment {
  filename: string;
  /** Base64-encoded file content. */
  content: string;
  contentType?: string;
}

export interface EmailMessage {
  /** Display name. Without one, the bare sender address is used. */
  fromName?: string;
  to: string | string[];
  cc?: string | string[];
  replyTo?: string | string[];
  subject: string;
  text: string;
  html: string;
  attachments?: EmailAttachment[];
  idempotencyKey?: string;
}

const redactEmails = (value: string) =>
  value.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted email]");

function formatSender(fromName?: string): string {
  const address = process.env.RESEND_FROM_EMAIL || DEFAULT_SENDER;
  if (!fromName) return address;
  // Names with characters such as "@" must be quoted to be a valid sender
  const name = /^[\w ]+$/.test(fromName) ? fromName : `"${fromName.replace(/["\\]/g, "\\$&")}"`;
  return `${name} <${address}>`;
}

/** Sends one email through Resend. Throws if Resend does not accept it. */
export async function sendEmail(message: EmailMessage): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured.");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(message.idempotencyKey ? { "Idempotency-Key": message.idempotencyKey } : {}),
      "User-Agent": "BuildMoat/1.0",
    },
    body: JSON.stringify({
      from: formatSender(message.fromName),
      to: message.to,
      cc: message.cc,
      reply_to: message.replyTo,
      // A subject cannot contain line breaks
      subject: message.subject.replace(/[\r\n]+/g, " "),
      text: message.text,
      html: message.html,
      attachments: message.attachments?.map(({ filename, content, contentType }) => ({
        filename,
        content,
        content_type: contentType,
      })),
    }),
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null) as { name?: unknown; message?: unknown } | null;
    const errorName = typeof details?.name === "string" ? details.name : "unknown_error";
    const reason = typeof details?.message === "string" ? redactEmails(details.message).slice(0, 240) : "";
    throw new Error(`Resend rejected the email (${errorName}, HTTP ${response.status})${reason ? `: ${reason}` : "."}`);
  }
}

/**
 * Sends several emails one at a time. Every email is attempted, so one failure
 * does not stop the others; it then throws with the reason for each failure.
 */
export async function sendEmails(messages: EmailMessage[]): Promise<void> {
  const failures: string[] = [];
  for (let index = 0; index < messages.length; index++) {
    try {
      await sendEmail(messages[index]);
    } catch (error) {
      failures.push(`email ${index + 1}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (failures.length > 0) {
    throw new Error(`${failures.length} of ${messages.length} emails failed. ${failures.join(" ")}`);
  }
}
