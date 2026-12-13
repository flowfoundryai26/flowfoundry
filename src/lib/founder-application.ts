import { validateEnquiry, formatEnquiry } from "./enquiry.ts";

export const founderSource = "Founder-Led Program";
export function validateFounderApplication(raw: Record<string, unknown>) {
  const { values, errors: baseErrors } = validateEnquiry(raw);
  const errors: Record<string, string> = { ...baseErrors };
  for (const key of [
    "phone",
    "company",
    "country",
    "budget",
    "service",
  ] as const) {
    if (!values[key]) errors[key] = "Please complete this field.";
  }
  const extra: Record<string, string> = {};
  for (const [key, max] of Object.entries({
    industry: 160,
    timeline: 180,
    challenges: 2000,
    existingWebsite: 500,
  })) {
    const value = raw[key] ?? "";
    extra[key] = typeof value === "string" ? value.trim() : "";
    if (
      typeof value !== "string" ||
      value.length > max ||
      (key !== "existingWebsite" && !extra[key])
    ) {
      errors[key] = "Enter a value within " + max + " characters.";
    }
  }
  if (extra.existingWebsite && !/^https?:\/\//i.test(extra.existingWebsite))
    errors.existingWebsite = "Enter an http or https website address.";
  else if (extra.existingWebsite && !URL.canParse(extra.existingWebsite))
    errors.existingWebsite = "Enter a valid website address.";
  if (raw.privacyConsent !== "yes")
    errors.privacyConsent = "Please acknowledge the Privacy Policy.";
  const text = [
    "Source: " + founderSource,
    formatEnquiry(values),
    "Industry: " + extra.industry,
    "Expected timeline: " + extra.timeline,
    "Business challenges: " + extra.challenges,
    extra.existingWebsite && "Existing website: " + extra.existingWebsite,
    "Privacy acknowledged: yes",
  ]
    .filter(Boolean)
    .join("\n\n");
  return { values, errors, text };
}
