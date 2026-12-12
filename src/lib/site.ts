/**
 * Single source of truth for navigation, brand facts and site metadata.
 * Pages read from here so the header, footer, sitemap and schema never drift.
 *
 * RULE: nothing in this file is aspirational. If a fact is not verified,
 * it is an empty string and every consumer renders nothing for it.
 */

export const SITE = {
  name: "FlowFoundry AI Solutions",
  short: "FlowFoundry",
  /**
   * Canonical origin. MUST match the host the infrastructure serves 200s on.
   * flowfoundryai.in 308-redirects to www, so www is canonical.
   */
  url: "https://www.flowfoundryai.in",
  email: "info@flowfoundryai.in",
  whatsapp: "+917330937354",
  whatsappDisplay: "+91 73309 37354",
  whatsappMessage:
    "Hi! I'd like to talk about automating a workflow in my business.",
  /** Where we operate. No office claim — distributed team. */
  region: "India",
  locality: "Vijayawada, Andhra Pradesh",
  responseTime: "Within one business day",
  description:
    "FlowFoundry designs business websites and builds AI agents, voice and WhatsApp automation, workflow automation, custom software and integrations around the way your business works.",
  tagline: "AI · Automation · Software",
} as const;

/**
 * Verified public profiles. These feed Organization.sameAs and Person.sameAs,
 * which Google reads as identity claims — an unverified URL is worse than none.
 *
 * TODO(flowfoundry): paste the real URLs below. Anything left as an empty
 * string is omitted from the rendered UI and from structured data automatically.
 */
export const PROFILES = {
  companyLinkedIn: "https://in.linkedin.com/company/flowfoundryai",
  founderLinkedIn: "https://in.linkedin.com/in/sriharsha-flowfoundry",
  founderGitHub: "",
} as const;

/** Only profiles that actually exist. Drives footer socials + schema sameAs. */
export const SOCIALS: { label: string; href: string }[] = (
  [
    { label: "LinkedIn", href: PROFILES.companyLinkedIn },
    { label: "GitHub", href: "https://github.com/flowfoundryai26" },
  ] as { label: string; href: string }[]
).filter((s) => s.href.length > 0);

export const waLink = (text: string = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    text
  )}`;

export const FOUNDER = {
  slug: "sri-harsha",
  name: "Sri Harsha M",
  role: "Founder - FlowFoundry AI Solutions",
  shortRole: "Founder & CTO",
  avatar: "/images/team/harsha.webp",
  place: "Vijayawada, Andhra Pradesh",
  bio:
    "Sri Harsha M founded FlowFoundry AI Solutions after seeing businesses told to replace their entire software stack in order to automate a single process. He works directly on delivery - mapping the workflow a business already runs, architecting the automation and integration layer, and building the AI agents and software that sit on top of it.",
  expertise: [
    "AI agent design and voice automation",
    "Workflow and CRM automation architecture",
    "Custom business software and operational portals",
    "API and third-party platform integration",
    "Business process mapping",
  ],
} as const;

export type WebsiteDemo = {
  slug: string;
  name: string;
  category: string;
  description: string;
  url: string;
  preview: string;
  previewAlt: string;
  status: "Concept Demo";
};

export const WEBSITE_DEMOS: WebsiteDemo[] = [
  {
    slug: "sage-dental",
    name: "Sage Dental Care",
    category: "Dental Clinic Website",
    description: "A modern dental clinic website concept with a calm visual design, clear treatment information and accessible enquiry pathways.",
    url: "https://sagadental.flowfoundryai.in/",
    preview: "/images/demos/sage-dental.webp",
    previewAlt: "Sage Dental Care demo homepage with a calm clinic photograph and appointment links",
    status: "Concept Demo",
  },
  {
    slug: "luna-glow",
    name: "Luna Glow Studio",
    category: "Beauty & Wellness Website",
    description: "An elegant beauty and wellness website concept with premium visual styling and a service-focused customer experience.",
    url: "https://lunastudio.flowfoundryai.in/",
    preview: "/images/demos/luna-glow.webp",
    previewAlt: "Luna Glow Studio demo homepage with monochrome salon imagery and service links",
    status: "Concept Demo",
  },
  {
    slug: "spice-stone",
    name: "Spice & Stone Kitchen",
    category: "Restaurant Website",
    description: "A restaurant website concept featuring inviting food presentation, menu discovery and reservation-oriented navigation.",
    url: "https://spicestone.flowfoundryai.in/",
    preview: "/images/demos/spice-stone.webp",
    previewAlt: "Spice and Stone demo homepage with food photography and menu and reservation links",
    status: "Concept Demo",
  },
  {
    slug: "urban-nest",
    name: "UrbanNest Realty",
    category: "Real Estate Website",
    description: "A sophisticated real estate website concept with architectural presentation and property-focused information.",
    url: "https://urbanest.flowfoundryai.in/",
    preview: "/images/demos/urban-nest.webp",
    previewAlt: "UrbanNest Realty demo homepage with architectural photography and property navigation",
    status: "Concept Demo",
  },
  {
    slug: "bright-path",
    name: "BrightPath Academy",
    category: "Education Website",
    description: "An educational institute website concept designed to communicate courses, learning opportunities and enquiry options.",
    url: "https://brightpath.flowfoundryai.in/",
    preview: "/images/demos/bright-path.webp",
    previewAlt: "BrightPath Academy demo homepage with course links and a classroom photograph",
    status: "Concept Demo",
  },
];
