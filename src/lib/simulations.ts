export const simulations = [
  {
    id: "reception",
    title: "AI Appointment Receptionist",
    industry: "Healthcare",
    description:
      "Follow a sample clinic enquiry from the front desk to an appointment and reminder.",
    service: "AI Agents & Intelligent Assistants",
    steps: [
      "Customer enquiry",
      "Service selection",
      "Available appointment slots",
      "Appointment confirmation",
      "Reminder preview",
    ],
  },
  {
    id: "qualification",
    title: "AI Lead Qualification",
    industry: "Professional services",
    description:
      "Qualify a sample website enquiry and see the record a sales team would receive.",
    service: "AI Agents & Intelligent Assistants",
    steps: [
      "Incoming enquiry",
      "Requirement collection",
      "Budget qualification",
      "Lead categorisation",
      "CRM record preview",
      "Sales notification preview",
    ],
  },
  {
    id: "follow-up",
    title: "Automated Customer Follow-Up",
    industry: "Retail & e-commerce",
    description:
      "Schedule a follow-up on a sample quotation and see how a reply changes its status.",
    service: "Business Process Automation",
    steps: [
      "New enquiry",
      "Scheduled follow-up",
      "Reminder message",
      "Customer response",
      "Updated lead status",
    ],
  },
] as const;
export type Simulation = (typeof simulations)[number];
