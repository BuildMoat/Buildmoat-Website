import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { sendEmail, sendEmails } from "./email";

const realFetch = globalThis.fetch;
const base = { to: "a@example.com", subject: "S", text: "T", html: "<p>H</p>" };
let sent: { headers: Record<string, string>; body: any }[];
let rejectRecipient: string | null;

beforeEach(() => {
  sent = [];
  rejectRecipient = null;
  process.env.RESEND_API_KEY = "dummy";
  delete process.env.RESEND_FROM_EMAIL;
  globalThis.fetch = (async (url: string, init: any) => {
    assert.equal(url, "https://api.resend.com/emails");
    const body = JSON.parse(init.body);
    sent.push({ headers: init.headers, body });
    return body.to === rejectRecipient
      ? new Response(JSON.stringify({ name: "validation_error", message: `Bad address ${body.to}` }), { status: 422 })
      : new Response(JSON.stringify({ id: "x" }), { status: 200 });
  }) as typeof fetch;
});
afterEach(() => { globalThis.fetch = realFetch; });

test("sends every supported field in Resend's format", async () => {
  await sendEmail({
    ...base, fromName: "BuildMoat", cc: "c@example.com", replyTo: "r@example.com", idempotencyKey: "k",
    attachments: [{ filename: "f.pdf", content: "QUJD", contentType: "application/pdf" }],
  });
  assert.deepEqual(sent[0].body, {
    ...base, from: "BuildMoat <hello@buildmoat.co.uk>", cc: "c@example.com", reply_to: "r@example.com",
    attachments: [{ filename: "f.pdf", content: "QUJD", content_type: "application/pdf" }],
  });
  assert.equal(sent[0].headers["Idempotency-Key"], "k");
});

test("uses the bare address without a name, quotes special names and honours RESEND_FROM_EMAIL", async () => {
  await sendEmail(base);
  process.env.RESEND_FROM_EMAIL = "x@example.com";
  await sendEmail({ ...base, fromName: "Emeka @ BuildMoat" });
  assert.deepEqual(sent.map((s) => s.body.from), ["hello@buildmoat.co.uk", '"Emeka @ BuildMoat" <x@example.com>']);
});

test("throws without an API key", async () => {
  delete process.env.RESEND_API_KEY;
  await assert.rejects(sendEmail(base), /RESEND_API_KEY is not configured/);
  assert.equal(sent.length, 0);
});

test("still sends the other emails when one is rejected, then reports the failure", async () => {
  rejectRecipient = "bad@example.com";
  await assert.rejects(
    sendEmails([{ ...base, to: "bad@example.com" }, base]),
    (error: Error) => /1 of 2 emails failed\. email 1: .*validation_error, HTTP 422/.test(error.message) && !error.message.includes("bad@example.com"),
  );
  assert.deepEqual(sent.map((s) => s.body.to), ["bad@example.com", "a@example.com"]);
});
