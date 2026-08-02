export async function postToSlack(message: string): Promise<void> {
  const botToken = process.env.SLACK_BOT_TOKEN;
  const channelId = process.env.SLACK_CHANNEL_ID;

  if (!botToken || !channelId) {
    console.log("Slack not configured — skipping notification");
    return;
  }

  try {
    // Open a DM channel with the user (required for user IDs starting with U)
    // For channel IDs starting with C/D this is also safe — returns the existing channel
    const openRes = await fetch("https://slack.com/api/conversations.open", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${botToken}`,
      },
      body: JSON.stringify({ users: channelId }),
    });
    const openData = await openRes.json() as { ok: boolean; channel?: { id: string }; error?: string };

    const targetChannel = openData.ok && openData.channel?.id ? openData.channel.id : channelId;

    if (!openData.ok) {
      console.warn("Slack conversations.open warning:", openData.error, "— posting directly to channel ID");
    }

    const postRes = await fetch("https://slack.com/api/chat.postMessage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${botToken}`,
      },
      body: JSON.stringify({ channel: targetChannel, text: message }),
    });
    const postData = await postRes.json() as { ok: boolean; error?: string };

    if (!postData.ok) {
      console.error("Slack chat.postMessage error:", postData.error);
    }
  } catch (err) {
    console.error("Failed to post to Slack:", err);
  }
}
