import Image from "next/image";
import { FOUNDER } from "@/lib/site";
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
            <span>Building Intelligent</span> <span>Software for a</span>{" "}
            <span>
              Better <em>Digital</em>
            </span>{" "}
            <span>
              <em>Future.</em>
            </span>
          </h1>
          <p className="hero-lede">
            FlowFoundry AI Solutions helps businesses transform their operations
            through intelligent automation, custom software engineering and
            exceptional digital experiences.
          </p>
          <div className="hero-actions">
            <a className="action action-blue" href="#contact">
              Book a Consultation <span aria-hidden="true">↗</span>
            </a>
            <a className="action action-line" href="#work">
              Explore Our Work <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-proof">
            <span aria-hidden="true">✓</span> MSME / Udyam registered{" "}
            <b aria-hidden="true">·</b> Founder-led in India
          </div>
        </div>
        <figure className="hero-figure">
          <div className="hero-frame">
            <Image
              src="/images/studio/dashboard-review.webp"
              alt="A professional comparing handwritten task notes with an operations dashboard"
              fill
              preload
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
            Your Technology Partner for <em>What Comes Next.</em>
          </h2>
          <p>
            We’re a founder-led software engineering company based in Greater
            Vijayawada, India. Our starting point is the work your team already
            does, the systems it relies on and the handoffs that slow it down.
          </p>
          <p>
            We design custom software around those realities, with a written
            scope, visible milestones and working software for you to review.
          </p>
          <a className="text-link" href="#founder">
            Meet the founder ↘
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
  const items = [
    [
      "Direct communication",
      "Discuss priorities with the founder and review business outcomes at clearly defined milestones.",
    ],
    [
      "Software you can maintain",
      "Custom-built components, documented decisions and a scalable architecture give future developers a clear starting point.",
    ],
    [
      "Security and quality",
      "We review access, permissions and failure paths, then test the agreed deliverables before handover.",
    ],
  ];
  return (
    <section id="approach" className="studio-section approach">
      <div className="studio-wrap split">
        <div>
          <p className="overline">Why FlowFoundry</p>
          <h2>
            Clarity from the <em>first conversation.</em>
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
          {items.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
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
          <p>
            Seven stages, each with something tangible for your team to review.
          </p>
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
          {steps.map(([title, body], i) => (
            <li key={title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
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
            Sri Harsha <em>M.</em>
          </h2>
          <strong>Founder & CTO, FlowFoundry AI Solutions</strong>
          <p>
            Sri Harsha founded FlowFoundry after seeing businesses asked to
            replace their entire software stack to automate a single process. He
            works directly on delivery, from mapping that first workflow to
            designing the integrations and building the software.
          </p>
          <p>
            That approach shapes how we collaborate. Start with the people doing
            the work, agree what a better process looks like and build from
            there.
          </p>
          <a className="text-link" href="#contact">
            Book a Consultation ↗
          </a>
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
