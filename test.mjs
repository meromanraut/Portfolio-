import { contact } from "./src/contact.js";
import assert from "node:assert/strict";
const message = {
  name: "Test",
  email: "demo@example.org",
  message: "Test message",
};
const env = { RESEND_API_KEY: "mock", RESEND_FROM: "test@example.org" };
const call = (data, keys = env) =>
  contact(
    new Request("https://example.org/api/contact", {
      method: "POST",
      headers: {
        origin: "https://example.org",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }),
    keys,
    async (url, opts) => {
      const body = JSON.parse(opts.body);
      assert.equal(body.reply_to, message.email);
      assert.deepEqual(body.to, ["romanraut321@gmail.com"]);
      return new Response("ok");
    }
  ).then((r) => r.status);
assert.equal(await call(message, {}), 503);
assert.equal(await call({ ...message, email: "bad" }), 400);
assert.equal(await call({ ...message, website: "spam" }), 400);
for (let n of [200, 200, 200, 429]) assert.equal(await call(message), n);
console.log("Contact tests passed");
