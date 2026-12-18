import { test } from "node:test";
import assert from "node:assert/strict";
import { validateEnquiry, validateRightsRequest } from "../src/validation/enquiry.js";
import { newReference } from "../src/models/RightsRequest.js";

const contact = { kind: "contact", name: " Asha Rao ", email: "Asha@Example.in", organisation: "Kirana Labs", size: "51-500",
  interest: "DPDP", country: "India", message: "We need a gap assessment.", consent: true };

test("accepts a valid contact enquiry and normalises it", () => {
  const { data, errors } = validateEnquiry(contact);
  assert.equal(errors, undefined);
  assert.equal(data.name, "Asha Rao");
  assert.equal(data.email, "asha@example.in");
  assert.equal(data.marketingOptIn, false);
});

test("drops fields that are not whitelisted", () => {
  const { data } = validateEnquiry({ ...contact, isAdmin: true, $where: "1" });
  assert.equal(data.isAdmin, undefined);
  assert.equal(data.$where, undefined);
});

test("requires explicit consent (true, not truthy)", () => {
  assert.ok(validateEnquiry({ ...contact, consent: "true" }).errors.consent);
  assert.ok(validateEnquiry({ ...contact, consent: undefined }).errors.consent);
});

test("rejects bad email, unknown interest, bad phone and non-string input", () => {
  const { errors } = validateEnquiry({ ...contact, email: "nope", interest: "Crypto", phone: "abc", name: { $gt: "" } });
  assert.deepEqual(Object.keys(errors).sort(), ["email", "interest", "name", "phone"]);
});

test("rejects an unknown form kind", () => {
  assert.ok(validateEnquiry({ ...contact, kind: "admin" }).errors.kind);
});

test("readiness review: accepts real results, rejects tampered ones", () => {
  const ok = { kind: "readiness", name: "Ravi", email: "r@x.in", organisation: "Acme", consent: true,
    readiness: { score: 15, band: "Warming up", gaps: [0, 9, 10] } };
  assert.equal(validateEnquiry(ok).errors, undefined);
  for (const readiness of [{ ...ok.readiness, score: 25 }, { ...ok.readiness, band: "Owned" }, { ...ok.readiness, gaps: [0, 1, 2, 3] }, { ...ok.readiness, gaps: [12] }]) {
    assert.ok(validateEnquiry({ ...ok, readiness }).errors.readiness);
  }
});

test("partner application: requires firm, profession and city; filters unknown areas", () => {
  const p = { kind: "partner", name: "Meera", email: "m@firm.in", consent: true,
    partner: { firm: "Iyer & Co", profession: "Chartered Accountant firm", city: "Pune", areas: ["Audit", "Hacking"] } };
  const { data, errors } = validateEnquiry(p);
  assert.equal(errors, undefined);
  assert.deepEqual(data.partner.areas, ["Audit"]);
  assert.deepEqual(Object.keys(validateEnquiry({ ...p, partner: {} }).errors).sort(), ["city", "firm", "profession"]);
});

test("rights request: validates type and details, needs no consent box", () => {
  const ok = { name: "Asha", email: "a@x.in", type: "Erasure", details: "Please delete my enquiry." };
  assert.equal(validateRightsRequest(ok).errors, undefined);
  assert.deepEqual(Object.keys(validateRightsRequest({ ...ok, type: "Refund", details: "" }).errors).sort(), ["details", "type"]);
});

test("reference numbers are well-formed and unique", () => {
  const refs = new Set(Array.from({ length: 500 }, newReference));
  assert.equal(refs.size, 500);
  for (const r of refs) assert.match(r, /^DR-\d{8}-[A-Z2-9]{6}$/);
});

test("newsletter: name, email and consent are enough", () => {
  const n = { kind: "newsletter", name: "Ravi", email: "ravi@x.in", consent: true };
  assert.equal(validateEnquiry(n).errors, undefined);
  assert.ok(validateEnquiry({ ...n, consent: false }).errors.consent);
});
