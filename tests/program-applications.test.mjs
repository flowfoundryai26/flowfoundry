import test from "node:test";
import assert from "node:assert/strict";
import {
  validateFounderApplication,
  founderSource,
} from "../src/lib/founder-application.ts";
import {
  candidateInput,
  hasPdfStructure,
  maxResumeBytes,
} from "../src/lib/careers/application.ts";
import { limitedBody } from "../src/lib/request-body.ts";

const founder = {
  name: "Sample Owner",
  email: "owner@example.test",
  company: "Sample Business",
  country: "India",
  phone: "+91 9876543210",
  industry: "Retail",
  service: "Website Development",
  currency: "USD",
  budget: "Let's discuss",
  timeline: "Next quarter",
  challenges: "Manual inventory entry",
  requirements: "An inventory tool",
  privacyConsent: "yes",
};

test("Alliance applications identify their source and require the additional project fields", () => {
  const result = validateFounderApplication(founder);
  assert.deepEqual(result.errors, {});
  assert.equal(founderSource, "Alliance");
  assert.ok(result.text.includes("Source: Alliance"));
  for (const key of [
    "company",
    "phone",
    "country",
    "industry",
    "service",
    "budget",
    "timeline",
    "challenges",
    "privacyConsent",
  ]) {
    assert.ok(
      validateFounderApplication({ ...founder, [key]: "" }).errors[key],
    );
  }
  assert.ok(
    validateFounderApplication({ ...founder, existingWebsite: "invalid" })
      .errors.existingWebsite,
  );
});

const candidate = {
  fullName: "Example Applicant",
  email: "candidate@example.test",
  phone: "+1 555 010 2222",
  country: "Canada",
  city: "Toronto",
  college: "Example College",
  degree: "Computer Science",
  graduationYear: "2027",
  technicalSkills: "SQL and React",
  githubUrl: "https://github.com/example",
  linkedinUrl: "https://www.linkedin.com/in/example",
  preferredStartDate: "2027-01-18",
  weeklyAvailability: "Ten hours",
  motivationStatement: "Learn to test web applications.",
  projectExperience: "A class project using SQL.",
  trackId: "full-stack",
  privacyConsent: "yes",
  acknowledgment: "yes",
};

function submission() {
  const form = new FormData();
  for (const [key, value] of Object.entries(candidate)) form.set(key, value);
  form.set(
    "resume",
    new File(["%PDF-1.7\nfixture\n%%EOF\n"], "resume.pdf", {
      type: "application/pdf",
    }),
  );
  return form;
}

test("candidates must choose an open track and acknowledge both terms", () => {
  const form = submission();
  assert.deepEqual(candidateInput(form, ["full-stack"]).errors, {});
  assert.ok(candidateInput(form, []).errors.trackId);
  form.delete("acknowledgment");
  form.delete("privacyConsent");
  assert.deepEqual(Object.keys(candidateInput(form, ["full-stack"]).errors), [
    "acknowledgment",
    "privacyConsent",
  ]);
});

test("invalid dates, document metadata and mismatched PDF bytes fail validation", () => {
  const form = submission();
  form.set("preferredStartDate", "2027-02-31");
  assert.ok(candidateInput(form, ["full-stack"]).errors.preferredStartDate);
  for (const file of [
    new File(["sample"], "resume.txt", { type: "text/plain" }),
    new File(["sample"], "resume.pdf", { type: "text/plain" }),
    new File([new Uint8Array(maxResumeBytes + 1)], "resume.pdf", {
      type: "application/pdf",
    }),
  ]) {
    form.set("resume", file);
    assert.ok(candidateInput(form, ["full-stack"]).errors.resume);
  }
  assert.equal(hasPdfStructure(new TextEncoder().encode("plain text")), false);
  assert.equal(
    hasPdfStructure(new TextEncoder().encode("%PDF-1.7 truncated")),
    false,
  );
  assert.equal(
    hasPdfStructure(new TextEncoder().encode("%PDF-1.7\nfixture\n%%EOF")),
    true,
  );
});

test("request-size limits apply even without a content-length header", async () => {
  const request = () =>
    new Request("http://localhost/test", { method: "POST", body: "12345" });
  assert.equal(await limitedBody(request(), 4), null);
  assert.equal(
    new TextDecoder().decode(await limitedBody(request(), 5)),
    "12345",
  );
});
