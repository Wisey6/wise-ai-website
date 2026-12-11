// Unit checks for the public homepage "Ask Wise AI" rules (no network).
// Run: node --test supabase/tests/site-ask.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { cleanText, cleanHistory, parseReply, costOf, ipHash, SCHEMA, SYSTEM, MAX_HISTORY_TURNS } from "../functions/site-ask/rules.ts";

test("cleanText scrubs contact details, control chars and length", () => {
  assert.equal(cleanText("Call me on 0412 345 678 or jess@acme.com.au", 400), "Call me on [number] or [email]");
  assert.equal(cleanText("+61 7 3123 4567 please", 400), "[number] please");
  assert.equal(cleanText("We open 9am-5pm, 6 days", 400), "We open 9am-5pm, 6 days");
  assert.equal(cleanText("a\u0000b\n\n c", 400), "ab c");
  assert.equal(cleanText("x".repeat(500), 400).length, 400);
  assert.equal(cleanText(42, 400), "");
});

test("cleanHistory keeps alternating pairs that start with the visitor", () => {
  assert.deepEqual(cleanHistory(null), []);
  assert.deepEqual(cleanHistory([{ role: "assistant", content: "hi" }]), []);
  assert.deepEqual(
    cleanHistory([{ role: "user", content: "a" }, { role: "assistant", content: "b" }, { role: "user", content: "c" }]),
    [{ role: "user", content: "a" }, { role: "assistant", content: "b" }],
  );
  assert.deepEqual(cleanHistory([{ role: "system", content: "x" }, { role: "user", content: "a" }, { role: "assistant", content: "" }]), []);
  const long = Array.from({ length: 30 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: `m${i}` }));
  const kept = cleanHistory(long);
  assert.equal(kept.length, MAX_HISTORY_TURNS * 2);
  assert.equal(kept[0].role, "user");
  assert.equal(kept.at(-1).content, "m29");
});

test("parseReply validates and tidies model output", () => {
  assert.equal(parseReply("not json"), null);
  assert.equal(parseReply(JSON.stringify({ answer: "", topic: "media", suggestions: [], cta: "none" })), null);
  const r = parseReply(JSON.stringify({ answer: " Yes. ", topic: "bogus", suggestions: ["a", "", "b", "c", "d", "x".repeat(90)], cta: "sell" }));
  assert.deepEqual(r, { answer: "Yes.", topic: "other", suggestions: ["a", "b", "c"], cta: "none" });
  assert.equal(parseReply(JSON.stringify({ answer: "ok", topic: "quoting", suggestions: [], cta: "book" })).cta, "book");
});

test("costOf uses Haiku 5.5 rates with cheap cache reads", () => {
  assert.equal(costOf(1_000_000, 0, 0, 0), 0.10);
  assert.equal(costOf(0, 0, 0, 1_000_000), 0.50);
  assert.ok(costOf(0, 1_000_000, 0, 0) < 0.02);
});

test("ipHash is stable, salted and never the address", async () => {
  const a = await ipHash("1.2.3.4", "s1");
  assert.equal(a, await ipHash("1.2.3.4", "s1"));
  assert.notEqual(a, await ipHash("1.2.3.4", "s2"));
  assert.ok(!a.includes("1.2.3.4"));
  assert.equal(a.length, 32);
});

test("prompt and schema cover the services and forbid prices", () => {
  for (const s of ["Cyber security", "Media generation", "Future-proofing", "Data collation", "Quoting tools", "AI agents"]) assert.ok(SYSTEM.includes(s), s);
  assert.match(SYSTEM, /Never quote a price/);
  assert.deepEqual(SCHEMA.required, ["answer", "topic", "suggestions", "cta"]);
  assert.equal(SCHEMA.additionalProperties, false);
});

test("only the website may call it", async () => {
  const { allowedOrigin } = await import("../functions/site-ask/rules.ts");
  assert.equal(allowedOrigin("https://wise-ai.au"), true);
  assert.equal(allowedOrigin("https://www.wise-ai.au"), true);
  assert.equal(allowedOrigin("http://localhost:8080"), true);
  assert.equal(allowedOrigin(null), false);
  assert.equal(allowedOrigin("https://wise-ai.au.evil.com"), false);
  assert.equal(allowedOrigin("https://evil.com"), false);
});

test("session ids are short and safe", async () => {
  const { cleanSession } = await import("../functions/site-ask/rules.ts");
  assert.equal(cleanSession("3F2504E0-4F89-11D3-9A0C-0305E82C3301"), "3f2504e0-4f89-11d3-9a0c-0305e82c3301");
  assert.equal(cleanSession("x'; drop table"), null);
  assert.equal(cleanSession(12), null);
});

test("prompt keeps it a business tool", () => {
  assert.match(SYSTEM, /not a general chatbot/);
  assert.match(SYSTEM, /personal, medical, legal, financial/);
  assert.match(SYSTEM, /off_topic/);
  assert.match(SYSTEM, /professional, polite/);
});
