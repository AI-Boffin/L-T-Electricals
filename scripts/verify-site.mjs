import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const root = process.cwd();
const expectedServices = [
  "House and office rewires",
  "Domestic and commercial electrical installations",
  "EICRs and electrical inspection & testing",
  "Landlord EICRs",
  "Consumer unit replacements, upgrades and inspections",
  "Indoor and outdoor lighting",
  "Flood lighting and large-area lighting",
  "Bespoke ambient and pathway lighting",
  "Sockets and switches",
  "Light fittings and lighting upgrades",
  "General electrical work and smaller electrical jobs",
];
const decode = value => value.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');
const home = readFileSync(join(root, ".next/server/app/index.html"), "utf8");
const eicr = readFileSync(join(root, ".next/server/app/eicr.html"), "utf8");
const visibleText = html => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, " ").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ");
const schemas = html => [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
const homeText = visibleText(home);
assert.ok(homeText.includes("Emergency call out"), "Emergency contact button missing from homepage");

for (const name of expectedServices) assert.ok(homeText.includes(name), `Service missing from visible homepage: ${name}`);
for (const area of ["Blackburn", "Darwen", "Accrington", "Great Harwood"]) assert.ok(homeText.includes(area), `Missing service area: ${area}`);
assert.equal((home.match(/<h1\b/g) || []).length, 1, "Homepage must have one primary heading");
assert.equal((eicr.match(/<h1\b/g) || []).length, 1, "EICR page must have one primary heading");
assert.ok(/<title>Local Electrician Blackburn &amp; Darwen \| L&amp;T Electrical Solutions Ltd<\/title>/.test(home), "Incorrect homepage title");
assert.ok(/rel="canonical" href="https:\/\/lntelectricals.co.uk\/?"/.test(home), "Incorrect homepage canonical URL");
assert.ok(/rel="canonical" href="https:\/\/lntelectricals.co.uk\/eicr"/.test(eicr), "Incorrect EICR canonical URL");
assert.ok(/property="og:image"/.test(home) && /opengraph-image/.test(home), "Missing social sharing image");
for (const html of [home, eicr]) {
  for (const match of html.matchAll(/href="(tel:[^"]+)"/g)) assert.equal(match[1], "tel:07485035381");
  for (const match of html.matchAll(/href="(mailto:[^"]+)"/g)) assert.equal(match[1], "mailto:enquiries@lntelectricals.co.uk");
  const schema = JSON.stringify(schemas(html));
  assert.ok(schema.includes('"telephone":"+447485035381"'));
  assert.ok(schema.includes('"email":"enquiries@lntelectricals.co.uk"'));
  for (const name of expectedServices) assert.ok(schema.includes(name), `Service missing from structured data: ${name}`);
}
assert.ok(!homeText.includes("18 years"));
console.log("PASS: all 11 requested services, four towns, canonical URLs, social metadata and contact links");

// Run the real route handler with a fake provider and fake environment.
// No credentials are loaded and no requests reach Resend.
const source = readFileSync(join(root, "src/app/api/contact/route.ts"), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const sent = [];
let providerMode = "success";
class FakeResend {
  emails = { send: async payload => {
    sent.push(payload);
    if (providerMode === "throw") throw new Error("Simulated provider outage");
    if (providerMode === "reject") return { data: null, error: { name: "validation_error" } };
    return { data: { id: "test-only-no-email-sent" }, error: null };
  } };
}
const env = { RESEND_API_KEY: "fake-key", CONTACT_FROM_EMAIL: "L&T Electrical Solutions Ltd <website@send.lntelectricals.co.uk>", CONTACT_TO_EMAIL: "enquiries@lntelectricals.co.uk" };
const sandbox = { exports: {}, require: name => { assert.equal(name, "resend"); return { Resend: FakeResend }; }, process: { env }, Request, Response, FormData, File, Buffer, console: { error() {} } };
vm.runInNewContext(compiled, sandbox, { filename: "contact-route.mock.cjs" });
const submit = async (overrides = {}, attachment) => {
  const form = new FormData();
  for (const [key, value] of Object.entries({ name: "Website test <script>", email: "test@example.com", phone: "07485 035381", area: "Blackburn", service: "Landlord EICR", message: "Test enquiry with <b>markup</b> and useful project details.", ...overrides })) form.set(key, value);
  if (attachment) for (const file of Array.isArray(attachment) ? attachment : [attachment]) form.append("attachments", file);
  return sandbox.exports.POST(new Request("http://localhost/api/contact", { method: "POST", body: form }));
};

const attachment = new File(["test attachment"], "electrics.png", { type: "image/png" });
assert.equal((await submit({}, attachment)).status, 200);
assert.equal(sent[0].to, env.CONTACT_TO_EMAIL);
assert.equal(sent[0].from, env.CONTACT_FROM_EMAIL);
assert.equal(sent[0].replyTo, "test@example.com");
assert.equal(sent[0].attachments.length, 1);
assert.equal(sent[0].attachments[0].content.toString(), "test attachment");
assert.ok(sent[0].html.includes("&lt;script&gt;"));
assert.ok(!sent[0].html.includes("<b>markup</b>"));
assert.equal((await submit({ email: "bad-email" })).status, 400);
assert.equal((await submit({ message: "Too short" })).status, 400);
assert.equal((await submit({}, new File(["not an image"], "document.pdf", { type: "application/pdf" }))).status, 400);
assert.equal(sent.length, 1, "Invalid forms must not reach the provider");
assert.equal((await submit({ website: "spam.example" })).status, 200);
assert.equal(sent.length, 1, "Honeypot submissions must not reach the provider");
const attachmentLimit = 4 * 1024 * 1024;
const oversized = await submit({}, new File([Buffer.alloc(attachmentLimit + 1)], "too-large.png", { type: "image/png" }));
assert.equal(oversized.status, 400);
assert.ok((await oversized.json()).error.includes("4MB"));
const combinedOversized = await submit({}, [
  new File([Buffer.alloc(3 * 1024 * 1024)], "first.png", { type: "image/png" }),
  new File([Buffer.alloc(2 * 1024 * 1024)], "second.png", { type: "image/png" }),
]);
assert.equal(combinedOversized.status, 400);
assert.equal((await submit({}, Array.from({ length: 6 }, (_, i) => new File(["image"], `photo-${i}.png`, { type: "image/png" })))).status, 400);
assert.equal(sent.length, 1, "Oversized or excessive attachments must not reach the provider");
assert.equal((await submit({}, new File([Buffer.alloc(attachmentLimit)], "at-limit.png", { type: "image/png" }))).status, 200);
assert.equal(sent.at(-1).attachments[0].content.length, attachmentLimit);
const boundaryForm = new FormData();
boundaryForm.append("attachments", new File([Buffer.alloc(attachmentLimit)], "at-limit.png", { type: "image/png" }));
boundaryForm.set("message", "Example enquiry with project details.");
const boundaryRequest = new Request("http://localhost/api/contact", { method: "POST", body: boundaryForm });
assert.ok((await boundaryRequest.arrayBuffer()).byteLength < 4_500_000, "Multipart request must leave room below the hosting limit");
console.log("PASS: 4MB boundary accepted; single-file, combined-size and file-count limits enforced before emailing");
providerMode = "reject";
assert.equal((await submit()).status, 502);
providerMode = "throw";
assert.equal((await submit()).status, 502);
delete env.RESEND_API_KEY;
const unavailable = await submit();
assert.equal(unavailable.status, 503);
assert.ok((await unavailable.json()).error.includes("07485 035381"));
console.log("PASS: enquiry recipient, sender, reply-to, attachments, escaping, validation, spam trap and provider failure handling");

// Exercise the restored emergency handler with the same fake provider: no real alert is sent.
const emergencySource = readFileSync(join(root, "src/app/api/emergency/route.ts"), "utf8");
const emergencyCompiled = ts.transpileModule(emergencySource, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const emergencyEnv = { ...env, RESEND_API_KEY: "fake-key" };
const emergencySandbox = { ...sandbox, exports: {}, process: { env: emergencyEnv } };
vm.runInNewContext(emergencyCompiled, emergencySandbox, { filename: "emergency-route.mock.cjs" });
const emergencyRequest = (payload, raw = false) => emergencySandbox.exports.POST(new Request("http://localhost/api/emergency", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: raw ? payload : JSON.stringify(payload),
}));
const callback = { name: "Callback <script>", phone: "07485 035381", note: "Tripping circuit <b>details</b>\nPlease call back." };
providerMode = "success";
assert.equal((await emergencyRequest(callback)).status, 200);
const alert = sent.at(-1);
assert.equal(alert.to, emergencyEnv.CONTACT_TO_EMAIL);
assert.equal(alert.from, emergencyEnv.CONTACT_FROM_EMAIL);
assert.equal(alert.headers.Importance, "high");
assert.equal(alert.headers["X-Priority"], "1");
assert.ok(alert.subject.startsWith("EMERGENCY CALL OUT"));
assert.ok(alert.html.includes("tel:07485035381"));
assert.ok(alert.html.includes("&lt;script&gt;"));
assert.ok(!alert.html.includes("<b>details</b>"));
const alertsBeforeValidation = sent.length;
for (const invalid of [null, [], { ...callback, name: "" }, { ...callback, phone: "+++++++" }]) {
  assert.equal((await emergencyRequest(invalid)).status, 400);
}
assert.equal((await emergencyRequest("invalid-json", true)).status, 400);
assert.equal(sent.length, alertsBeforeValidation, "Invalid callbacks must not reach the provider");
providerMode = "reject";
assert.equal((await emergencyRequest(callback)).status, 502);
providerMode = "throw";
const emergencyFailure = await emergencyRequest(callback);
assert.equal(emergencyFailure.status, 502);
assert.ok((await emergencyFailure.json()).error.includes("07485 035381"));
delete emergencyEnv.RESEND_API_KEY;
assert.equal((await emergencyRequest(callback)).status, 503);
console.log("PASS: emergency callback recipient, sender, priority headers, details, validation and delivery failure fallback");
console.log("No emails sent during these checks.");
