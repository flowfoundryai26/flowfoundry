import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { FOUNDER, PROFILES } from "@/lib/site";
import { industries, services } from "@/lib/studio";
import Icon, { type IconName } from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  webPageSchema,
} from "@/lib/schema";
import {
  ProgramHero,
  Heading,
  Photo,
  Timeline,
  Questions,
  FinalCall,
} from "@/components/ProgramEditorial";
import ContactButtons from "@/components/ContactButtons";

const path = "/alliance";
const description =
  "Work directly with FlowFoundry’s founder to scope software, AI and automation projects. Explore the process, review solutions and discuss your business requirements.";
export const metadata = pageMeta({
  title: "Alliance",
  description,
  path,
  imageSize: { width: 1440, height: 960 },
  image: "/images/founder-program/founder-program-hero.webp",
});
const breadcrumb = [{ name: "Alliance", path }];
const audiences = [
  ["Startup founders", industries[4]],
  ["Small and medium businesses", industries[5]],
  ["E-commerce brands", industries[1]],
  ["Healthcare organizations", industries[0]],
  ["Professional service companies", industries[2]],
  [
    "Businesses seeking digital transformation",
    [
      "",
      "delivery-plan",
      "Turn disconnected forms and manual approvals into a traceable digital process.",
      "Wireframes and planning notes beside a laptop",
    ],
  ],
  [
    "Organizations seeking AI and automation",
    [
      "",
      "discovery-workshop",
      "Identify repetitive decisions, design human review steps and connect the tools you already use.",
      "People mapping a workflow on a whiteboard",
    ],
  ],
] as const;
const benefits: [IconName, string, string][] = [
  [
    "chat",
    "Direct founder consultation",
    "Discuss the business problem with Sri Harsha M.",
  ],
  [
    "scope",
    "Personalized requirement discovery",
    "Map your people, tools and current bottlenecks.",
  ],
  [
    "tools",
    "Technology and architecture guidance",
    "Review suitable platforms and the trade-offs they bring.",
  ],
  [
    "scope",
    "Transparent project proposals",
    "See deliverables, dependencies and commercial terms in writing.",
  ],
  [
    "check",
    "Clearly defined project scope",
    "Agree what the first release covers and how you’ll review it.",
  ],
  [
    "stages",
    "Milestone-based development",
    "Break delivery into stages with concrete review points.",
  ],
  [
    "chat",
    "Direct technical communication",
    "Bring engineering questions to the people making the decisions.",
  ],
  [
    "tools",
    "Progress demonstrations",
    "Review working increments and give feedback along the way.",
  ],
  [
    "handover",
    "Structured testing and handover",
    "Walk through agreed scenarios, documentation and access.",
  ],
  [
    "support",
    "Post-launch support options",
    "Discuss maintenance and improvements as a separate scope.",
  ],
];
const steps = [
  [
    "Share Your Requirements",
    "Email or WhatsApp us about the workflow, who uses it and what you want to change.",
  ],
  [
    "Founder Consultation",
    "Discuss priorities, constraints and the problem behind the request.",
  ],
  [
    "Technical Strategy & Scope",
    "Review architecture options, dependencies and a practical first release.",
  ],
  [
    "Proposal & Project Agreement",
    "Review milestones, responsibilities, pricing and terms before committing.",
  ],
  [
    "Development, Testing & Delivery",
    "Review working software, test agreed scenarios and complete handover.",
  ],
] as const;
const faqs = [
  {
    q: "What is Alliance?",
    a: "A project partnership with direct founder involvement, from understanding the business problem to defining scope and reviewing delivery.",
  },
  {
    q: "Who can apply?",
    a: "Founders and organizations looking for software, AI, automation or integrations can submit a business requirement.",
  },
  {
    q: "Will I communicate directly with the founder?",
    a: "Yes. Sri Harsha M participates directly in technical discovery and project communication.",
  },
  {
    q: "How is project pricing determined?",
    a: "Pricing depends on the agreed scope, integrations and delivery requirements. You review the proposal before entering a project agreement.",
  },
  {
    q: "Can international businesses participate?",
    a: "FlowFoundry welcomes enquiries worldwide. Meeting times, currency and delivery arrangements are agreed during discovery.",
  },
  {
    q: "What happens after I apply?",
    a: "We review your requirements and use your contact details to discuss fit, questions and next steps.",
  },
  {
    q: "What support options are available?",
    a: "Maintenance, fixes and future improvements can be scoped separately. Coverage and responsibilities depend on the project agreement.",
  },
];

export default function AlliancePage() {
  return (
    <div className="studio program-page">
      <JsonLd
        data={graph(
          webPageSchema({
            path,
            name: "Alliance",
            description,
            breadcrumb,
          }),
          breadcrumbSchema(path, breadcrumb),
          faqSchema(path, faqs),
        )}
      />
      <ProgramHero
        eyebrow="Alliance"
        title={
          <>
            Your Vision.
            <br />
            Our Engineering.
            <br />
            <em>Direct Founder Involvement.</em>
          </>
        }
        description="Work directly with FlowFoundry’s founder and technical leadership to transform your business requirements into thoughtfully designed software, intelligent automation and scalable digital solutions."
        primary={["Apply for Alliance", "#apply"]}
        secondary={["Discover the Benefits", "#benefits"]}
        image="founder-program/founder-program-hero"
        alt="Hands aligning translucent blue plans across a sunlit meeting table"
        caption="Discovery · Strategy · Delivery"
        note={
          <>
            <Image src={FOUNDER.avatar} width={44} height={44} alt="" />
            <div>
              <strong>Sri Harsha M</strong>
              <small>Founder &amp; CTO · FlowFoundry AI Solutions</small>
            </div>
          </>
        }
      />
      <section className="program-section">
        <div className="studio-wrap program-feature">
          <Photo
            src="founder-program/business-consultation"
            alt="Two people working through a question together at a laptop"
          />
          <div>
            <Heading label="About the program">
              Technology Partnership With a <em>Personal Approach.</em>
            </Heading>
            <p>
              Sri Harsha M, Founder &amp; CTO, starts with the way your business
              works today. Bring a stalled handoff, a product idea or a system
              your team has outgrown.
            </p>
            <p>
              Together we map the requirement, discuss technical choices and
              agree a written scope. During delivery, you see working milestones
              and can raise questions directly.
            </p>
          </div>
        </div>
      </section>
      <section className="program-section program-tint">
        <div className="studio-wrap">
          <Heading label="Who should apply?">
            Where does work <em>slow down?</em>
          </Heading>
          <div className="program-audiences">
            {audiences.map(([name, [, photo, body, alt]]) => (
              <article key={name}>
                <Photo
                  src={"studio/" + photo}
                  alt={alt}
                  sizes="(max-width: 760px) 30vw, 16vw"
                />
                <div>
                  <h3>{name}</h3>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="benefits" className="program-section">
        <div className="studio-wrap">
          <div className="program-feature benefit-intro">
            <Heading label="Program benefits">
              A clear view of <em>every decision.</em>
            </Heading>
            <Photo
              src="founder-program/software-architecture"
              alt="A translucent modular cube assembled in layers"
            />
          </div>
          <dl className="program-benefits">
            {benefits.map(([icon, title, body]) => (
              <div key={title}>
                <dt>
                  <Icon name={icon} />
                  {title}
                </dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="program-section program-tint">
        <div className="studio-wrap program-split">
          <div>
            <Heading label="Solutions we deliver">
              What can we <em>build together?</em>
            </Heading>
            <Photo
              src="founder-program/technology-strategy"
              alt="A workshop group mapping the steps of a business process"
            />
          </div>
          <div className="program-services">
            {services.map((s) => (
              <Link key={s.id} href={"/#service-" + s.id}>
                <Photo src={"studio/" + s.photo} alt={s.alt} sizes="100px" />
                <span>{s.title}</span>
                <Icon />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Timeline
        label="How the program works"
        title={
          <>
            From a requirement to <em>working software.</em>
          </>
        }
        steps={steps}
      />
      <section className="program-section">
        <div className="studio-wrap founder-letter">
          <Image
            src={FOUNDER.avatar}
            width={260}
            height={310}
            alt="Sri Harsha M, Founder and CTO of FlowFoundry AI Solutions"
          />
          <div>
            <p className="overline">Message from the founder</p>
            <blockquote>
              “My focus is on building software that solves real business
              problems, with clear communication and accountability throughout
              the project.”
            </blockquote>
            <p>
              <strong>Sri Harsha M</strong> · Founder &amp; CTO
            </p>
            <a className="text-link" href={PROFILES.founderLinkedIn}>
              Founder profile <Icon />
            </a>
          </div>
        </div>
      </section>
      <section id="apply" className="program-section program-tint">
        <div className="studio-wrap program-split">
          <div>
            <Heading label="Alliance application">
              Tell us what you <em>have in mind.</em>
            </Heading>
            <p>
              Share the problem, the people affected and the outcome you need.
              We’ll use these details to review your project.
            </p>
          </div>
          <ContactButtons subject="Alliance enquiry" message="Hi FlowFoundry, I’d like to discuss a project through Alliance." />
        </div>
      </section>
      <Questions items={faqs} />
      <FinalCall button="Apply for Alliance">
        Let&apos;s Turn Your Business Vision Into a <em>Working Solution.</em>
      </FinalCall>
    </div>
  );
}
