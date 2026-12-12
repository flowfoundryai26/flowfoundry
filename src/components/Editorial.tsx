import Image from "next/image";
import Icon, { type IconName } from "./Icon";
import ConsultationLink from "./ConsultationLink";
import { FOUNDER, PROFILES } from "@/lib/site";
import { industries, questions, steps } from "@/lib/studio";

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="studio-wrap hero-grid">
        <div className="hero-copy">
          <p className="overline">
            <i aria-hidden="true" />
            AI · Automation · Software
          </p>
          <h1>
            Websites, AI Automation &amp; Custom Software That Help{" "}
            <em>Your Business Grow.</em>
          </h1>
          <p className="hero-lede">
            FlowFoundry AI Solutions helps growing businesses attract customers,
            automate repetitive work and streamline operations through
            professional websites, intelligent AI agents and custom business
            software.
          </p>
          <div className="hero-actions">
            <ConsultationLink className="action action-blue" />
            <a className="action action-line" href="#work">
              Explore Our Work <Icon name="down" />
            </a>
          </div>
          <ul className="hero-proof">
            {[
              "MSME / Udyam Registered",
              "Founder-Led Engineering",
              "Based in India · Available Worldwide",
            ].map((fact) => (
              <li key={fact}>
                <Icon name="check" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <figure className="hero-figure">
          <div className="hero-frame">
            <Image
              src="/images/studio/dashboard-review.webp"
              alt="A professional comparing handwritten task notes with an operations dashboard"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 760px) 93vw, 47vw"
            />
            <span className="picture-tick tl" aria-hidden="true" />
            <span className="picture-tick br" aria-hidden="true" />
          </div>
          <figcaption>
            <span>
              FIG. 01 <b>/</b> WORKFLOW REVIEW
            </span>
            <span aria-hidden="true" className="registration" />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Technology() {
  const tech = [
    ["React", "react"],
    ["Next.js", "nextdotjs"],
    ["TypeScript", "typescript"],
    ["Node.js", "nodedotjs"],
    ["Cloudflare", "cloudflare"],
    ["Vercel", "vercel"],
  ];
  return (
    <section
      className="tech-strip"
      id="technology"
      aria-labelledby="tech-heading"
    >
      <div className="studio-wrap tech-line">
        <h2 id="tech-heading">
          Our technology <br />
          stack
        </h2>
        <ul>
          {tech.map(([name, id]) => (
            <li key={id}>
              <Image
                src={"/images/logos/" + id + ".svg"}
                alt=""
                width={27}
                height={27}
              />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="studio-section">
      <div className="studio-wrap about-grid">
        <figure className="about-image photo-reveal">
          <Image
            src="/images/studio/discovery-workshop.webp"
            alt="Three people mapping the steps of a workflow on a whiteboard"
            fill
            sizes="(max-width: 760px) 92vw, 40vw"
          />
        </figure>
        <div>
          <p className="overline">About FlowFoundry</p>
          <h2>
            Your Technology Partner for <em>Smarter Business Operations.</em>
          </h2>
          <p>
            FlowFoundry AI Solutions is a founder-led AI automation and software
            development company based in Greater Vijayawada, India.
          </p>
          <p>
            We work with businesses to understand their operational challenges,
            identify opportunities for improvement and develop practical digital
            solutions tailored to their requirements.
          </p>
          <p>
            From professional websites and e-commerce platforms to AI-powered
            assistants and custom business applications, we focus on building
            solutions that businesses can use, maintain and grow with.
          </p>
          <ul className="benefit-list">
            {[
              "Direct access to the founder",
              "Transparent project scope",
              "Milestone-based delivery",
              "Clear communication",
              "Documentation and handover",
              "Flexible ongoing support",
            ].map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
          <a className="text-link" href="#founder">
            Meet the founder <Icon />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section id="industries" className="studio-section">
      <div className="studio-wrap">
        <p className="overline">Industries we serve</p>
        <h2>
          Built for the way <em>you work.</em>
        </h2>
        <div className="industry-grid">
          {industries.map(([name, photo, body, alt]) => (
            <article key={name}>
              <div className="industry-photo photo-reveal">
                <Image
                  src={"/images/studio/" + photo + ".webp"}
                  alt={alt}
                  fill
                  sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw"
                />
              </div>
              <h3>{name}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  const items: [IconName, string, string][] = [
    [
      "chat",
      "Founder-Led Communication",
      "Work directly with the person responsible for technical delivery.",
    ],
    [
      "scope",
      "Transparent Project Scope",
      "Understand deliverables, responsibilities and commercial terms before development begins.",
    ],
    [
      "stages",
      "Milestone-Based Development",
      "Review progress at agreed stages throughout the project.",
    ],
    [
      "tools",
      "Business-Focused Solutions",
      "Build around operational requirements and existing business tools.",
    ],
    [
      "handover",
      "Documentation & Handover",
      "Receive the agreed documentation, access and project deliverables.",
    ],
    [
      "support",
      "Post-Launch Support",
      "Discuss ongoing maintenance and support based on your requirements.",
    ],
  ];
  return (
    <section id="approach" className="studio-section approach">
      <div className="studio-wrap split">
        <div>
          <p className="overline">Why FlowFoundry</p>
          <h2>
            Why Businesses Can Choose <em>FlowFoundry.</em>
          </h2>
          <Image
            className="editorial-image"
            src="/images/studio/written-scope.webp"
            alt="A printed project scope and milestone checklist beside a laptop"
            width={1200}
            height={800}
            sizes="(max-width: 760px) 90vw, 40vw"
          />
        </div>
        <div className="principles">
          {items.map(([icon, title, body]) => (
            <article key={title}>
              <h3>
                <Icon name={icon} /> {title}
              </h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="studio-section">
      <div className="studio-wrap split">
        <div>
          <p className="overline">Our process</p>
          <h2>
            From discovery <em>to delivery.</em>
          </h2>
          <p>Five stages, with a deliverable and a decision at each review.</p>
          <Image
            className="editorial-image"
            src="/images/studio/delivery-plan.webp"
            alt="A printed wireframe, architecture sketches and a laptop displaying a Kanban board"
            width={1280}
            height={720}
            sizes="(max-width: 760px) 92vw, 40vw"
          />
        </div>
        <ol className="timeline">
          {steps.map(([title, body, deliverable, approval], i) => (
            <li key={title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
                <p>
                  <strong>You receive</strong> · {deliverable}
                </p>
                <p>
                  <strong>Your approval</strong> · {approval}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section id="founder" className="studio-section founder">
      <div className="studio-wrap founder-grid">
        <div className="portrait">
          <Image
            src={FOUNDER.avatar}
            alt="Sri Harsha M, founder and CTO of FlowFoundry AI Solutions"
            fill
            sizes="(max-width: 760px) 75vw, 30vw"
          />
        </div>
        <div>
          <p className="overline">Meet the founder</p>
          <h2>
            Work Directly With <em>the Founder.</em>
          </h2>
          <strong>Sri Harsha M · Founder &amp; CTO</strong>
          <p>
            I’m Sri Harsha, Founder and CTO of FlowFoundry AI Solutions. I work
            directly with businesses to understand their challenges, define
            practical technology solutions and oversee development from the
            first conversation through delivery.
          </p>
          <p>
            My focus is on building software that solves real business problems,
            with clear communication and accountability throughout the project.
          </p>
          <div className="link-row">
            <ConsultationLink className="text-link" />
            <a
              className="text-link"
              href={PROFILES.founderLinkedIn}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <Icon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="studio-section">
      <div className="studio-wrap split">
        <div>
          <p className="overline">Frequently asked questions</p>
          <h2>
            Before we <em>begin.</em>
          </h2>
        </div>
        <div className="faqs">
          {questions.map(([q, a]) => (
            <details key={q} name="studio-faq">
              <summary>
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
