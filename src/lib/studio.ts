export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Our Work", "work"],
  ["Process", "process"],
  ["Contact", "contact"],
] as const;

export const services = [
  {
    id: "websites",
    title: "Website Development",
    photo: "modular-cube",
    alt: "Translucent modular blocks lit in blue and gold assembling into a cube",
    body: "Responsive business websites with clear navigation, thoughtful content and accessible enquiry forms.",
    benefit: "Help visitors find the right service and start a conversation.",
  },
  {
    id: "commerce",
    title: "E-commerce Development",
    photo: "retail-checkout",
    alt: "Tablet displaying an online checkout beside a leather bag and stylus",
    body: "Storefronts that connect product discovery with checkout, fulfilment and customer updates.",
    benefit: "Give customers a clearer path from browsing to purchase.",
  },
  {
    id: "agents",
    title: "AI Agents & Intelligent Assistants",
    photo: "robotics",
    alt: "Illustration of a precision robotic arm",
    body: "Voice and chat assistants that answer from your knowledge base, capture enquiries and hand exceptions to a person.",
    benefit:
      "Keep routine requests moving while your team handles judgement calls.",
  },
  {
    id: "automation",
    title: "Business Process Automation",
    photo: "automation",
    alt: "Close-up of electronic components on a circuit board",
    body: "Connect approvals, notifications and follow-ups across the tools your team already uses.",
    benefit:
      "Give each task an owner and reduce manual copying between systems.",
  },
  {
    id: "custom",
    title: "Custom Software Development",
    photo: "software",
    alt: "Source code on a development screen",
    body: "Operational portals, dashboards and internal applications shaped around your business rules.",
    benefit: "Bring scattered processes into a tool your team can maintain.",
  },
  {
    id: "saas",
    title: "SaaS Product Development",
    photo: "servers",
    alt: "Rows of network equipment in a server room",
    body: "Take a product from its first user journey to a working release, with account access and a foundation for iteration.",
    benefit: "Test the core product with users before expanding the scope.",
  },
  {
    id: "integrations",
    title: "CRM & API Integrations",
    photo: "automation",
    alt: "Interconnected components on a circuit board",
    body: "Connect CRM records with calendars, messaging, payments and third-party platforms through their APIs.",
    benefit: "Keep customer information consistent across handoffs.",
  },
  {
    id: "healthcare",
    title: "Healthcare Technology Solutions",
    photo: "healthcare-tablet",
    alt: "A clinician holding a tablet with a medical dashboard in a hospital corridor",
    body: "Map appointment queues, reception workflows and departmental handoffs before designing the software around them.",
    benefit:
      "Help clinic staff coordinate administrative work with clearer records.",
  },
] as const;

export const industries = [
  [
    "Healthcare",
    "healthcare-tablet",
    "Connect reception, appointments and department handoffs so staff can follow each administrative task.",
    "A clinician holding a tablet with a medical dashboard in a hospital corridor",
  ],
  [
    "Retail & E-commerce",
    "retail-checkout",
    "Bring catalogue, order updates and customer enquiries into a connected shopping experience.",
    "Tablet displaying an online checkout beside a leather bag and stylus",
  ],
  [
    "Professional Services",
    "professional-analytics",
    "Route enquiries to the right specialist and track approvals through to delivery.",
    "An analytics dashboard on a laptop beside a coffee and an open notebook",
  ],
  [
    "Hospitality",
    "hospitality",
    "Connect menus, reservation enquiries and guest updates across channels.",
  ],
  [
    "Startups & Technology",
    "startup",
    "Turn an early product idea into a testable release with a clear scope.",
  ],
  [
    "Small and Medium Businesses",
    "business",
    "Replace repeated spreadsheet entry with practical tools that fit the existing operation.",
  ],
] as const;

export const steps = [
  [
    "Discovery & Consultation",
    "A working brief covering the problem, the people involved and the tools you use today.",
  ],
  [
    "Requirements & Strategy",
    "A scope with priorities, acceptance criteria, milestones and responsibilities.",
  ],
  [
    "UI/UX Design",
    "User flows and interface designs for your team to review before the build.",
  ],
  [
    "Development & Integration",
    "Working software in reviewable increments, connected to agreed systems.",
  ],
  [
    "Testing & Quality Assurance",
    "Checks for key journeys, permissions, failure paths and responsive layouts.",
  ],
  [
    "Deployment & Handover",
    "A launch plan, deployment access and documentation for the people running the system.",
  ],
  [
    "Ongoing Support",
    "An agreed plan for maintenance, fixes and improvements based on actual use.",
  ],
] as const;

export const questions = [
  [
    "What services does FlowFoundry provide?",
    "We build websites, e-commerce stores, AI assistants, business automations, custom software, SaaS products, CRM integrations and healthcare technology.",
  ],
  [
    "How much does a project cost?",
    "We quote after discovery. The proposal sets out the deliverables, integrations, milestones and payment terms so you can review the cost before work begins.",
  ],
  [
    "Do you work with international clients?",
    "We work remotely from India. Share your country and time zone so we can confirm project fit, meeting times and delivery arrangements during consultation.",
  ],
  [
    "How long does development take?",
    "Timing depends on the scope, integration access and review cycles. We agree a milestone schedule after mapping the requirements.",
  ],
  [
    "Who owns the completed software?",
    "Our published terms provide a business-use licence. We clarify ownership, source access, third-party licences and handover terms in your project agreement before development starts.",
  ],
  [
    "Can you integrate with existing business systems?",
    "Yes. We review the available APIs, permissions and data flows, then agree how the new software will connect with your current tools.",
  ],
  [
    "How does project communication work?",
    "You discuss the workflow with the founder, agree deliverables and review progress at the milestones set out for your project.",
  ],
  [
    "Do you provide ongoing maintenance and support?",
    "Maintenance and improvements can be scoped alongside the build. We agree the coverage, responsibilities and terms for your project.",
  ],
] as const;
