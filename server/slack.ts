export async function postToSlack(message: string): Promise<void> {
  const botToken = process.env.SLACK_BOT_TOKEN;
  const channelId = process.env.SLACK_CHANNEL_ID;

  // Prefer bot token + channel ID (supports DMs and channels)
  if (botToken && channelId) {
    try {
      const res = await fetch("https://slack.com/api/chat.postMessage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${botToken}`,
        },
        body: JSON.stringify({ channel: channelId, text: message }),
      });
      const data = await res.json() as { ok: boolean; error?: string };
      if (!data.ok) {
        console.error("Slack chat.postMessage error:", data.error);
      }
    } catch (err) {
      console.error("Failed to post to Slack:", err);
    }
    return;
  }

  // Fallback: incoming webhook URL
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) {
    console.log("Slack not configured — skipping notification");
    return;
  }
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: message }),
    });
    if (!res.ok) {
      console.error("Slack webhook returned non-OK status:", res.status);
    }
  } catch (err) {
    console.error("Failed to post to Slack:", err);
  }
}
