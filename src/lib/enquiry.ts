import { services } from "./studio";

export const budgets = [
  "Under ₹1 lakh",
  "₹1–5 lakh",
  "₹5–15 lakh",
  "₹15 lakh or more",
  "To be discussed",
] as const;
export const serviceOptions = [
  ...services.map((s) => s.title),
  "Help me define the scope",
];
export const fields = {
  name: ["Full name", 120],
  email: ["Business email", 254],
  company: ["Company name", 180],
  country: ["Country", 100],
  service: ["Service required", 100],
  budget: ["Estimated project budget", 100],
  requirements: ["Project requirements", 4000],
} as const;
export type Enquiry = Record<keyof typeof fields, string>;

export function parseEnquiry(input: unknown): Enquiry | null {
  if (!input || typeof input !== "object") return null;
  const values = {} as Enquiry;
  for (const key of Object.keys(fields) as (keyof Enquiry)[]) {
    const value = (input as Record<string, unknown>)[key];
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.length > fields[key][1]
    )
      return null;
    values[key] = value.trim();
  }
  if (
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(values.email) ||
    !serviceOptions.includes(values.service) ||
    !budgets.some((b) => b === values.budget)
  )
    return null;
  return values;
}

export function formatEnquiry(values: Enquiry) {
  return (Object.keys(fields) as (keyof Enquiry)[])
    .map((key) => fields[key][0] + ": " + values[key])
    .join("\n\n");
}
