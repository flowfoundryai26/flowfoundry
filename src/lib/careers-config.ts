export const internshipTracks = [
  {
    id: "full-stack",
    title: "Full Stack Development Intern",
    discipline: "Engineering",
    image: "fullstack-internship",
    alt: "A developer’s screen showing a code editor",
    skills: [
      "HTML, CSS and JavaScript",
      "React and Next.js",
      "Node.js or Python",
      "REST APIs",
      "SQL and databases",
      "Git and GitHub",
    ],
    focus:
      "Build a small application from its first interface to a working API and database.",
    assignment:
      "Connect a form to an API, validate the input and trace how a record reaches the database.",
  },
  {
    id: "ai-automation",
    title: "AI & Automation Intern",
    discipline: "AI & data",
    image: "ai-automation-internship",
    alt: "A layered blue network of connected modules",
    skills: [
      "Python",
      "n8n",
      "REST APIs",
      "Webhooks",
      "AI fundamentals",
      "Workflow automation",
    ],
    focus:
      "Explore AI-assisted workflows, intelligent assistants and API integrations.",
    assignment:
      "Map a repetitive task and test a webhook-driven workflow with sample data.",
  },
  {
    id: "software-testing",
    title: "Software Development & Testing Intern",
    discipline: "Engineering",
    image: "software-testing-internship",
    alt: "Two screens showing a testing matrix and a code editor",
    skills: [
      "Python or JavaScript",
      "Object-oriented programming",
      "SQL",
      "Testing fundamentals",
      "Debugging",
      "Git",
    ],
    focus:
      "Practice quality assurance, test-case documentation, debugging and supervised development.",
    assignment:
      "Write a test case, isolate a defect in a training application and document a fix.",
  },
  {
    id: "ui-ux",
    title: "UI/UX Design Intern",
    discipline: "Design & product",
    image: "uiux-internship",
    alt: "Mobile wireframe sketches, blue swatches and a pencil beside a laptop",
    skills: [
      "Figma",
      "Wireframing",
      "Interactive prototyping",
      "Design systems",
      "Responsive design",
      "User research fundamentals",
    ],
    focus:
      "Turn a user journey into wireframes and an interactive prototype, then review its usability.",
    assignment:
      "Design a responsive screen and explain how the interaction changes on a smaller device.",
  },
  {
    id: "product-management",
    title: "Product & Project Management Intern",
    discipline: "Design & product",
    image: "product-management-internship",
    alt: "A project planner reviewing milestones on a monitor",
    skills: [
      "Communication",
      "Product research",
      "Documentation",
      "Requirement gathering",
      "Project planning",
      "Task management",
    ],
    focus:
      "Explore product requirements, collaborative planning and supervised project coordination.",
    assignment:
      "Turn a discovery note into a scoped requirement, acceptance criteria and a delivery plan.",
  },
  {
    id: "data-engineering",
    title: "Data Engineering Intern",
    discipline: "AI & data",
    image: "data-engineering-internship",
    alt: "A laptop displaying a data analysis dashboard",
    skills: [
      "Python",
      "SQL",
      "CSV and JSON processing",
      "Data cleaning",
      "Database fundamentals",
    ],
    focus:
      "Transform sample datasets, check their quality and develop a supervised reporting pipeline.",
    assignment:
      "Clean two differently structured datasets and document the checks behind a report.",
  },
] as const;

export const internshipAcknowledgment =
  "I understand that this is a three-month unpaid, learning-focused internship program. I understand that applying does not guarantee selection or future employment.";

export const careerFaqs = [
  {
    q: "Is the internship paid?",
    a: "The program is unpaid. Review the terms before applying.",
  },
  { q: "What is the duration?", a: "Each internship runs for three months." },
  {
    q: "Who can apply?",
    a: "Students, recent graduates and early-career applicants with the foundational skills listed for an open track can apply.",
  },
  {
    q: "Can students apply?",
    a: "Yes. Share your academic commitments so availability can be discussed during selection.",
  },
  {
    q: "Is prior work experience required?",
    a: "Prior employment is not required. Coursework, independent work and learning projects can demonstrate your foundations.",
  },
  {
    q: "Is the internship remote or onsite?",
    a: "The work mode depends on the opportunity and will be discussed before selection.",
  },
  {
    q: "What is the weekly commitment?",
    a: "Weekly availability is mutually agreed during selection.",
  },
  {
    q: "How are candidates selected?",
    a: "We screen profiles for track alignment. Shortlisted candidates may receive a relevant, time-limited assessment and an interview.",
  },
  {
    q: "Will mentorship be available?",
    a: "Tracks open according to supervision capacity. Selected candidates review supervision arrangements before onboarding.",
  },
  {
    q: "Does completion guarantee employment?",
    a: "No. Applying or completing the program does not guarantee selection, paid conversion or employment.",
  },
];

export const recruitmentSteps = [
  [
    "Application Submission",
    "For an open track, email or WhatsApp us with the track name and your availability. We’ll explain how to share your profile.",
  ],
  [
    "Profile Screening",
    "We review your foundations, interests and fit with the learning objectives.",
  ],
  [
    "Technical Assessment, if applicable",
    "Where needed, a short, time-limited exercise explores skills relevant to the opportunity.",
  ],
  [
    "Interview",
    "Discuss your approach, ask questions and review the proposed supervision arrangements.",
  ],
  [
    "Selection & Documentation",
    "Selected candidates receive the terms and documents to review privately.",
  ],
  [
    "Onboarding",
    "Agree the schedule, set learning goals and arrange access to the appropriate tools.",
  ],
] as const;
