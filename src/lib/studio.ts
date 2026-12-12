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
    body: "A business website should answer a buyer’s first questions and make it easy to enquire.",
    problem:
      "Visitors can leave when services, pricing context or next steps are hard to find.",
    deliverables: [
      "Responsive design",
      "Business and service pages",
      "Enquiry forms",
      "Technical SEO and analytics setup",
    ],
    example:
      "A consultancy gives buyers a clear route from service information to a project enquiry.",
    cta: "Discuss Your Website",
  },
  {
    id: "commerce",
    title: "E-commerce Development",
    photo: "boutique-inventory",
    alt: "A shop owner checking a garment against her inventory on a tablet",
    body: "Connect shopping, checkout and fulfilment in one storefront.",
    problem:
      "Taking orders through separate chats and spreadsheets makes stock and order updates hard to follow.",
    deliverables: [
      "Product catalogue",
      "Checkout and payment integration",
      "Order notifications",
      "Store management handover",
    ],
    example:
      "A gifting shop takes online orders and sends fulfilment updates from one place.",
    cta: "Plan Your Store",
  },
  {
    id: "agents",
    title: "AI Agents & Intelligent Assistants",
    photo: "product-review",
    alt: "Two people reviewing a software feature together on a laptop",
    body: "Help customers get answers and route complex enquiries to your team.",
    problem: "Staff repeatedly answer the same questions while enquiries wait.",
    deliverables: [
      "Knowledge and conversation design",
      "Chat or voice assistant",
      "Human handoff rules",
      "Scenario testing",
    ],
    example:
      "A clinic assistant collects appointment preferences before reception confirms the booking.",
    cta: "Discuss Your AI Assistant",
  },
  {
    id: "automation",
    title: "Business Process Automation",
    photo: "discovery-workshop",
    alt: "Three people mapping the steps of a workflow on a whiteboard",
    body: "Connect the steps people repeat across tools every day.",
    problem:
      "Copying records and chasing approvals slows down the next person in the process.",
    deliverables: [
      "Workflow map",
      "Approval and notification flows",
      "Exception handling",
      "Operating guide",
    ],
    example:
      "An approved purchase request creates a task for finance and informs the requester.",
    cta: "Map Your Workflow",
  },
  {
    id: "custom",
    title: "Custom Software Development",
    photo: "software",
    alt: "Source code on a development screen",
    body: "Build an internal tool around your business rules.",
    problem:
      "Shared spreadsheets make it difficult to see who changed a record or what happens next.",
    deliverables: [
      "Role-based portal",
      "Business rules and validation",
      "Reporting views",
      "Documentation and handover",
    ],
    example:
      "A distributor tracks dispatch requests, approvals and delivery status in one place.",
    cta: "Discuss Your Software",
  },
  {
    id: "saas",
    title: "SaaS Product Development",
    photo: "delivery-plan",
    alt: "Product wireframes and architecture sketches beside a digital Kanban board",
    body: "Turn a product idea into a release that early users can try.",
    problem:
      "Building every proposed feature at once makes the core idea expensive to test.",
    deliverables: [
      "MVP scope",
      "Account management",
      "Core product workflow",
      "Deployment and feedback plan",
    ],
    example:
      "A founder pilots a subscription portal with one customer group before expanding.",
    cta: "Plan Your MVP",
  },
  {
    id: "integrations",
    title: "CRM & API Integrations",
    photo: "dashboard-review",
    alt: "A professional comparing handwritten tasks with an operations dashboard",
    body: "Keep customer and operational records in sync across existing systems.",
    problem:
      "Teams lose context when sales, calendars and payments use separate records.",
    deliverables: [
      "API and access review",
      "Field mapping",
      "Sync and retry handling",
      "Integration documentation",
    ],
    example:
      "A qualified enquiry creates a CRM record and assigns a follow-up task.",
    cta: "Discuss Your Integrations",
  },
  {
    id: "healthcare",
    title: "Healthcare Technology Solutions",
    photo: "clinic-check-in",
    alt: "A clinic receptionist showing a patient a tablet at check-in",
    body: "Coordinate reception, appointments and department handoffs.",
    problem:
      "When queues and records sit in different systems, staff have to re-enter details.",
    deliverables: [
      "Administrative workflow mapping",
      "Reception and queue views",
      "Role-based access",
      "Handover and staff guidance",
    ],
    example:
      "A clinic gives reception and its billing desk a shared view of appointment status.",
    cta: "Discuss Your Clinic Workflow",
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
    "We map the people, tools and bottlenecks in your current workflow.",
    "A short requirements brief.",
    "Confirm the problem and the outcome you want.",
  ],
  [
    "Proposal, Scope & Agreement",
    "We define deliverables, responsibilities, milestones and commercial terms.",
    "A written scope, proposal and acceptance criteria.",
    "Approve the scope and agreement before work begins.",
  ],
  [
    "UI/UX Design & Development",
    "We design the key journeys, build the software and connect agreed integrations.",
    "Design previews and working increments for review.",
    "Review designs and confirm milestone decisions.",
  ],
  [
    "Testing & Client Approval",
    "We check key journeys, responsive layouts, permissions and failure cases.",
    "A testable release and a record of outstanding items.",
    "Test the agreed scenarios and sign off for launch.",
  ],
  [
    "Launch, Handover & Support",
    "We deploy the approved release and walk through day-to-day operation.",
    "Agreed access, documentation and support options.",
    "Confirm handover and any ongoing support scope.",
  ],
] as const;

export const questions = [
  [
    "What services do you provide?",
    "We build websites, online stores, AI assistants, business automations, custom software and SaaS products. We also connect existing systems and design administrative tools for healthcare teams.",
  ],
  [
    "How much does a project cost?",
    "We prepare a quote after understanding your scope, integrations and priorities. The budget ranges in the enquiry form help start that conversation.",
  ],
  [
    "How long will my project take?",
    "We propose a schedule once we understand the work, access requirements and review cycles. You can review the milestones before committing.",
  ],
  [
    "Do you work with international clients?",
    "We welcome enquiries worldwide and work remotely from India. We agree meeting times, currency and delivery arrangements during discovery.",
  ],
  [
    "Can I review progress during development?",
    "Yes. At agreed milestones you can review designs or working software, give feedback and confirm the next stage.",
  ],
  [
    "What are your payment terms?",
    "Your project agreement sets the payment schedule, invoicing currency and due dates. You can review those terms before work begins.",
  ],
  [
    "Who owns the completed software?",
    "Our published terms provide a business-use licence. We document ownership, licensing and third-party restrictions in your project agreement.",
  ],
  [
    "Will I receive source code?",
    "We agree source access, repository handover and any third-party restrictions in writing before development begins.",
  ],
  [
    "Can you work with my existing systems?",
    "We review your tools, API access and data flows, then agree which connections are practical and how to handle exceptions.",
  ],
  [
    "Do you provide maintenance after launch?",
    "Maintenance, fixes and future improvements can be scoped separately. Coverage, responsibilities and response arrangements are agreed for your project.",
  ],
  [
    "Are you open to white-label development partnerships?",
    "Send your requirements, delivery model and confidentiality expectations. We can review fit and discuss terms before committing.",
  ],
  [
    "How do I get started?",
    "Tell us what you want to build or improve using the enquiry form, email or WhatsApp. We’ll review the requirements and discuss the next step.",
  ],
] as const;
