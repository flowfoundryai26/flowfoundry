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
] as const;
