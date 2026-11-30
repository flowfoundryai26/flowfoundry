export const PRODUCTS = [
  {
    name: "Ventrivon",
    category: "Startup networking",
    status: "MVP",
    url: "https://ventrivon.flowfoundryai.in/",
    logo: "/images/logos/ventrivon.svg",
    logoAlt: "Ventrivon's dark green V on a lime square",
    description:
      "Rooted in Andhra Pradesh, Ventrivon helps founders, mentors and independent professionals across India find collaborators and learn from each other.",
    capabilityLabel: "Available in the MVP",
    capabilities: [
      "Find members by role, location or skill",
      "Send invitations and message your connections",
      "Share updates and questions in the community feed",
      "Explore mentor-led courses and journals in Grow Unit",
    ],
  },
  {
    name: "Orivyntra",
    category: "HealthTech / Hospital Management Software",
    status: "In Development",
    url: "https://orivyntra.flowfoundryai.in/",
    logo: "/images/logos/orivyntra.svg",
    logoAlt: "Orivyntra's teal geometric emblem on a navy square",
    description:
      "We're developing a modular platform to connect hospital departments. Teams at small and mid-sized hospitals in India can share their workflows and register for early access.",
    capabilityLabel: "Planned capabilities under evaluation",
    capabilities: [
      "Patient registration, records and department handoffs",
      "Appointment scheduling, queues and reception workflows",
      "Hospital billing, pharmacy and inventory management",
      "Assisted workflow automation and operational analytics",
    ],
  },
  {
    name: "Allocira",
    category: "LegalTech / Financial Management SaaS",
    status: "Early Access / In Development",
    url: "https://allocira.flowfoundryai.in/",
    logo: "/images/logos/allocira.svg",
    logoAlt: "Allocira's four ascending white bars on a blue square",
    description:
      "We're developing Allocira to help law firms and LLPs track partner earnings and see how each payout is calculated. Managing partners and finance teams can explore the concept preview and join the early-access waitlist.",
    capabilityLabel: "Planned capabilities",
    capabilities: [
      "Track revenue, expenses and each partner's contributions",
      "Calculate draft payouts using the firm's profit-sharing rules",
      "Review financial dashboards and individual partner statements",
      "Keep a payout history with role-based approvals and an audit trail",
    ],
  },
] as const;
