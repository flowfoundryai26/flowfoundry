import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { pageMeta } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  webPageSchema,
} from "@/lib/schema";
import { careerFaqs, recruitmentSteps } from "@/lib/careers-config";
import { careerIntake } from "@/lib/careers/intake";
import {
  FinalCall,
  Heading,
  Photo,
  ProgramHero,
  Questions,
  Timeline,
} from "@/components/ProgramEditorial";
import RoadmapDrawing from "./RoadmapDrawing";
import CareersView from "./view";

const path = "/careers";
const breadcrumb = [{ name: "Careers & Internships", path }];
const description =
  "Explore FlowFoundry’s three-month unpaid internships in engineering, AI, automation, design, product and data. Review learning tracks, availability and application terms.";
export const metadata = pageMeta({
  title: "Careers & Internships",
  description,
  path,
  imageSize: { width: 1440, height: 960 },
  image: "/images/careers/careers-hero.webp",
});

const parameters = [
  ["Duration", "3 Months"],
  ["Compensation", "Unpaid"],
  ["Program type", "Learning-focused internship"],
  ["Work mode", "Based on the specific opportunity"],
  ["Weekly availability", "Mutually agreed during selection"],
  ["Selection", "Screening and relevant assessments"],
  ["Supervision", "Subject to available mentorship capacity"],
];
const roadmap = [
  [
    "Foundations & Onboarding",
    "Meet your supervisor, set up your environment and agree learning objectives. Introductory assignments cover the engineering practices used in your track.",
  ],
  [
    "Practical Learning & Development",
    "Work through supervised exercises, document decisions and solve problems collaboratively. Code reviews are included where available.",
  ],
  [
    "Completion & Evaluation",
    "Finish the learning assignments, test and document your work, review feedback and complete the asset and access handover.",
  ],
] as const;

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const { track } = await searchParams;
  const intake = careerIntake();
  const initialTrack =
    intake.openIds.find((id) => id === track) ?? "";
  return (
    <div className="studio program-page">
      <JsonLd
        data={graph(
          webPageSchema({
            path,
            name: "Careers & Internships",
            description,
            breadcrumb,
          }),
          breadcrumbSchema(path, breadcrumb),
          faqSchema(path, careerFaqs),
        )}
      />
      <ProgramHero
        eyebrow="Careers at FlowFoundry"
        title={
          <>
            Learn. Build.
            <br />
            <em>Create the Future.</em>
          </>
        }
        description="Explore learning-focused opportunities in software engineering, artificial intelligence, automation and digital product development through FlowFoundry’s internship program."
        primary={["Explore Internship Opportunities", "#internships"]}
        secondary={["How to Apply", "#recruitment-process"]}
        image="careers/careers-hero"
        alt="Illustrative study workspace with a learner reviewing a software interface"
        caption="Software · Design · Data"
        note={
          <>
            <Icon name="stages" />
            <div>
              <strong>Three-month unpaid internship</strong>
              <small>
                {intake.openIds.length
                  ? "Review availability by track below."
                  : "Applications are currently closed."}
              </small>
            </div>
          </>
        }
      />
      <section className="program-section">
        <div className="studio-wrap program-feature">
          <Photo
            src="careers/technology-learning"
            alt="Illustrative shared workspace with learners working at laptops"
          />
          <div>
            <Heading label="Life at FlowFoundry">
              A Place to Learn, <em>Experiment and Grow.</em>
            </Heading>
            <p>
              FlowFoundry is an early-stage, founder-led technology company.
              Learning starts with a well-defined problem, a small experiment
              and a clear explanation of what happened.
            </p>
            <p>
              Practice responsible engineering, ask questions and document
              decisions. Working through problems together creates space for
              constructive feedback and professional communication.
            </p>
          </div>
        </div>
      </section>
      <section className="program-section program-tint">
        <div className="studio-wrap">
          <Heading label="Internship terms">
            The three-month <em>program.</em>
          </Heading>
          <dl className="program-terms">
            {parameters.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CareersView
        initialTrack={initialTrack}
        openIds={intake.openIds}
      >
        <section className="program-section program-tint">
          <div className="studio-wrap program-feature">
            <div>
              <Heading label="Learning opportunities">
                Practice the work <em>behind the tools.</em>
              </Heading>
              <p>
                Depending on the track and supervision plan, assignments
                introduce modern development tools, GitHub-based workflows and
                the documentation behind startup product decisions.
              </p>
              <ul className="program-benefit-lines">
                <li>Practical, supervised learning assignments</li>
                <li>Collaborative problem-solving and constructive feedback</li>
                <li>Technical documentation and startup product development</li>
              </ul>
            </div>
            <Photo
              src="careers/internship-roadmap"
              alt="A folded blue paper staircase alongside a pencil and notebook"
            />
          </div>
        </section>
        <section className="program-section">
          <div className="studio-wrap program-split">
            <Heading label="Learning roadmap">
              Three months, <em>stage by stage.</em>
            </Heading>
            <div className="learning-roadmap">
              {roadmap.map(([title, body], i) => (
                <details key={title} name="roadmap" open={i === 0}>
                  <summary>
                    <RoadmapDrawing month={i + 1} />
                    <span>
                      <small>Month {i + 1}</small>
                      {title}
                    </span>
                  </summary>
                  <p>{body}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <Timeline
          id="recruitment-process"
          label="Recruitment process"
          title={
            <>
              How to <em>apply.</em>
            </>
          }
          steps={recruitmentSteps}
        />
      </CareersView>
      <section className="program-section">
        <div className="studio-wrap program-split">
          <Heading label="Onboarding documentation">
            Before your <em>first assignment.</em>
          </Heading>
          <div>
            <p>
              Selected candidates may receive the following documents privately
              to review before access is granted.
            </p>
            <ul className="program-benefit-lines">
              {[
                "Internship Agreement",
                "Non-Disclosure Agreement",
                "Intellectual Property Assignment",
                "Access Control & Acceptable Use Agreement",
                "Asset & Credential Handover documentation",
              ].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Questions items={careerFaqs} />
      <FinalCall
        text="Build your foundational skills, explore emerging technologies and take the next step in your professional journey."
        button={intake.openIds.length ? "Contact us about an internship" : "Ask about internships"}
      >
        Start Your Journey <em>in Technology.</em>
      </FinalCall>
    </div>
  );
}
