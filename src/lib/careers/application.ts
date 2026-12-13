export const maxResumeBytes = 3 * 1024 * 1024;
export const candidateFields = [
  { name: "fullName", label: "Full name", max: 120, autoComplete: "name" },
  {
    name: "email",
    label: "Email address",
    max: 254,
    type: "email",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone number",
    max: 32,
    type: "tel",
    autoComplete: "tel",
  },
  { name: "country", label: "Country", max: 100, autoComplete: "country-name" },
  { name: "city", label: "City", max: 120, autoComplete: "address-level2" },
  { name: "college", label: "Institution", max: 180 },
  { name: "degree", label: "Degree or qualification", max: 180 },
  { name: "graduationYear", label: "Graduation year", max: 4 },
  {
    name: "technicalSkills",
    label: "Technical skills",
    max: 1500,
    multiline: true,
  },
  { name: "githubUrl", label: "GitHub URL", type: "url", max: 500 },
  { name: "linkedinUrl", label: "LinkedIn URL", type: "url", max: 500 },
  {
    name: "portfolioUrl",
    label: "Portfolio URL (optional)",
    type: "url",
    max: 500,
    optional: true,
  },
  { name: "weeklyAvailability", label: "Weekly availability", max: 160 },
  {
    name: "preferredStartDate",
    label: "Expected joining date",
    type: "date",
    max: 10,
  },
  {
    name: "motivationStatement",
    label: "Why are you interested in joining FlowFoundry?",
    max: 1000,
    multiline: true,
  },
  {
    name: "projectExperience",
    label: "Relevant project experience",
    max: 2000,
    multiline: true,
  },
] satisfies {
  name: string;
  label: string;
  max: number;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  multiline?: boolean;
}[];

export function candidateInput(data: FormData, openIds: readonly string[]) {
  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};
  for (const field of candidateFields) {
    const raw = data.get(field.name);
    const value = typeof raw === "string" ? raw.trim() : "";
    values[field.name] = value;
    if (
      (!field.optional && !value) ||
      value.length > field.max ||
      (raw !== null && typeof raw !== "string")
    ) {
      errors[field.name] = "Please review " + field.label.toLowerCase() + ".";
    } else if (
      field.type === "url" &&
      value &&
      (!/^https?:\/\//i.test(value) || !URL.canParse(value))
    ) {
      errors[field.name] = "Use a complete http or https URL.";
    }
  }
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(values.email))
    errors.email = "Enter a valid email address.";
  if (
    !/^\+?[\d ()-]{7,32}$/.test(values.phone) ||
    values.phone.replace(/\D/g, "").length < 7
  )
    errors.phone = "Enter a valid phone number.";
  if (!/^(19|20)\d{2}$/.test(values.graduationYear))
    errors.graduationYear = "Enter a four-digit graduation year.";
  const date = new Date(values.preferredStartDate + "T00:00:00Z");
  if (
    !Number.isFinite(date.getTime()) ||
    date.toISOString().slice(0, 10) !== values.preferredStartDate
  )
    errors.preferredStartDate = "Choose a valid joining date.";
  const trackId = String(data.get("trackId") ?? "");
  if (!openIds.includes(trackId))
    errors.trackId = "Choose a track that is accepting applications.";
  for (const key of ["acknowledgment", "privacyConsent"]) {
    if (data.get(key) !== "yes")
      errors[key] = "This acknowledgment is required.";
  }
  const resume = data.get("resume");
  if (
    !(resume instanceof File) ||
    !resume.size ||
    resume.size > maxResumeBytes ||
    !/\.pdf$/i.test(resume.name) ||
    (resume.type && resume.type !== "application/pdf")
  ) {
    errors.resume = "Upload a PDF résumé of up to 3 MB.";
  }
  return { values, errors, trackId, resume };
}

export function hasPdfStructure(bytes: Uint8Array) {
  const decoder = new TextDecoder("ascii");
  return (
    /^%PDF-\d\.\d/.test(decoder.decode(bytes.slice(0, 8))) &&
    /%%EOF\s*$/.test(decoder.decode(bytes.slice(-1024)))
  );
}
