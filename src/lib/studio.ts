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
    photo: "dashboard-design",
    alt: "A hand on a laptop trackpad below a blue and grey dashboard",
    body: "Responsive business websites with clear navigation, thoughtful content and accessible enquiry forms.",
    benefit: "Help visitors find the right service and start a conversation.",
  },
  {
    id: "commerce",
    title: "E-commerce Development",
    photo: "boutique-inventory",
    alt: "A shop owner checking a garment against her inventory on a tablet",
    body: "Storefronts that connect product discovery with checkout, fulfilment and customer updates.",
    benefit: "Give customers a clearer path from browsing to purchase.",
  },
  {
    id: "agents",
    title: "AI Agents & Intelligent Assistants",
    photo: "product-review",
    alt: "Two people reviewing a software feature together on a laptop",
    body: "Voice and chat assistants that answer from your knowledge base, capture enquiries and hand exceptions to a person.",
    benefit:
      "Keep routine requests moving while your team handles judgement calls.",
  },
  {
    id: "automation",
    title: "Business Process Automation",
    photo: "discovery-workshop",
    alt: "Three people mapping the steps of a workflow on a whiteboard",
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
    photo: "delivery-plan",
    alt: "Product wireframes and architecture sketches beside a digital Kanban board",
    body: "Take a product from its first user journey to a working release, with account access and a foundation for iteration.",
    benefit: "Test the core product with users before expanding the scope.",
  },
  {
    id: "integrations",
    title: "CRM & API Integrations",
    photo: "dashboard-review",
    alt: "A professional comparing handwritten tasks with an operations dashboard",
    body: "Connect CRM records with calendars, messaging, payments and third-party platforms through their APIs.",
    benefit: "Keep customer information consistent across handoffs.",
  },
  {
    id: "healthcare",
    title: "Healthcare Technology Solutions",
    photo: "clinic-check-in",
    alt: "A clinic receptionist showing a patient a tablet at check-in",
    body: "Map appointment queues, reception workflows and departmental handoffs before designing the software around them.",
    benefit:
      "Help clinic staff coordinate administrative work with clearer records.",
  },
] as const;

export const industries = [
  [
    "Healthcare",
    "clinic-check-in",
    "Connect reception, appointments and department handoffs so staff can follow each administrative task.",
    "A clinic receptionist showing a patient a tablet at check-in",
  ],
  [
    "Retail & E-commerce",
    "boutique-inventory",
    "Bring catalogue, order updates and customer enquiries into a connected shopping experience.",
    "A shop owner checking a garment against her inventory on a tablet",
  ],
  [
    "Professional Services",
    "project-review",
    "Route enquiries to the right specialist and track approvals through to delivery.",
    "A consultant reviewing a project timeline on a large monitor",
  ],
  [
    "Hospitality",
    "hotel-reservations",
    "Connect menus, reservation enquiries and guest updates across channels.",
    "A front desk manager reviewing the reservation calendar at a hotel",
  ],
  [
    "Startups & Technology",
    "product-review",
    "Turn an early product idea into a testable release with a clear scope.",
    "Two people reviewing a software feature together on a laptop",
  ],
  [
    "Small and Medium Businesses",
    "dispatch-review",
    "Replace repeated spreadsheet entry with practical tools that fit the existing operation.",
    "A warehouse operator checking a tablet beside parcels ready for dispatch",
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
