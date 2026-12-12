import { services } from "./studio.ts";

export const budgetRanges = {
  INR: ["Under ₹1 lakh", "₹1–5 lakh", "₹5–15 lakh", "₹15 lakh+"],
  USD: [
    "Under $1,000",
    "$1,000–$2,500",
    "$2,500–$5,000",
    "$5,000–$10,000",
    "$10,000+",
  ],
  GBP: [
    "Under £1,000",
    "£1,000–£2,500",
    "£2,500–£5,000",
    "£5,000–£10,000",
    "£10,000+",
  ],
  EUR: [
    "Under €1,000",
    "€1,000–€2,500",
    "€2,500–€5,000",
    "€5,000–€10,000",
    "€10,000+",
  ],
  AUD: [
    "Under A$1,000",
    "A$1,000–A$2,500",
    "A$2,500–A$5,000",
    "A$5,000–A$10,000",
    "A$10,000+",
  ],
} as const;
export type Currency = keyof typeof budgetRanges;
export const discuss = "Let's discuss";
export const serviceOptions = [
  ...services.map((s) => s.title),
  "Help me define the scope",
];
export const fields = {
  name: ["Full Name", 120],
  email: ["Email Address", 254],
  company: ["Company Name", 180],
  country: ["Country", 100],
  phone: ["Phone / WhatsApp Number", 32],
  service: ["Service Required", 100],
  currency: ["Currency", 3],
  budget: ["Estimated Budget", 100],
  requirements: ["Project Requirements", 4000],
} as const;
export type Field = keyof typeof fields;
export type Enquiry = Record<Field, string>;
export type FieldErrors = Partial<Record<Field, string>>;
export const fieldKeys = Object.keys(fields) as Field[];

export function validateEnquiry(input: unknown) {
  const errors: FieldErrors = {};
  const raw =
    input && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};
  const values = {} as Enquiry;
  for (const key of fieldKeys) {
    const value = raw[key] ?? "";
    values[key] = typeof value === "string" ? value.trim() : "";
    if (typeof value !== "string" || value.length > fields[key][1])
      errors[key] = "Use up to " + fields[key][1] + " characters.";
    if (
      (key === "name" || key === "email" || key === "requirements") &&
      !values[key]
    )
      errors[key] = "Please complete this field.";
  }
  if (
    values.email &&
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(values.email)
  )
    errors.email = "Enter a valid email address.";
  if (
    values.phone &&
    (!/^\+?[\d ().-]+$/.test(values.phone) || !/\d/.test(values.phone))
  )
    errors.phone = "Enter a phone number with an optional country code.";
  if (values.service && !serviceOptions.includes(values.service))
    errors.service = "Choose a listed service.";
  // Older pages submitted INR bands without a currency.
  if (!values.currency && values.budget) {
    values.currency = "INR";
    if (values.budget === "₹15 lakh or more") values.budget = "₹15 lakh+";
    if (values.budget === "To be discussed") values.budget = discuss;
  }
  if (values.currency && !Object.hasOwn(budgetRanges, values.currency))
    errors.currency = "Choose a listed currency.";
  const ranges: readonly string[] = Object.hasOwn(budgetRanges, values.currency)
    ? budgetRanges[values.currency as Currency]
    : [];
  if (
    values.budget &&
    values.budget !== discuss &&
    !ranges.includes(values.budget)
  )
    errors.budget = "Choose a range for this currency.";
  return { values, errors };
}
export function formatEnquiry(values: Enquiry) {
  return fieldKeys
    .filter((key) => values[key] && (key !== "currency" || values.budget))
    .map((key) => fields[key][0] + ": " + values[key])
    .join("\n\n");
}
