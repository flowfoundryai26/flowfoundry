"use client";
import { useRef, useState } from "react";
import { EVENTS, track } from "@/lib/analytics";
import { simulations } from "@/lib/simulations";
import Icon from "./Icon";
import Image from "next/image";
import { PRODUCTS } from "@/lib/content/products";
import { WEBSITE_DEMOS } from "@/lib/site";

const categories = [
  "All Projects",
  "E-commerce",
  "Websites",
  "AI & Automation",
  "SaaS",
  "Custom Software",
];
type Project = {
  name: string;
  filters: string[];
  category: string;
  status: string;
  body: string;
  stack: string;
  href: string;
  image: string;
  alt: string;
  cta: string;
  detail: string;
  industry: string;
};
const projects: Project[] = [
  {
    name: "iLoveSurprises",
    filters: ["E-commerce"],
    category: "E-commerce",
    status: "Software Contribution",
    body: "Our previous work for iLoveSurprises focused on referral tracking and affiliate commission software, supporting the management of referral-based sales and commission calculations.",
    detail:
      "The desktop and mobile previews show the public gifts storefront. Our contribution covered the software used to track referrals and calculate affiliate commissions. The implementation stack for that contribution has not been published.",
    industry: "Gifts & surprises",
    stack: "",
    href: "https://ilovesurprises.com/",
    image: "ilovesurprises",
    alt: "The live iLoveSurprises storefront on desktop",
    cta: "Visit Live Website",
  },
  ...PRODUCTS.map((p) => ({
    name: p.name,
    filters: p.name === "Allocira" ? ["SaaS"] : ["Custom Software"],
    category: p.name === "Allocira" ? "SaaS" : "Custom Software",
    status: "In-House Product | " + p.status,
    body: p.description,
    detail: p.capabilityLabel + ": " + p.capabilities.join(". ") + ".",
    industry: p.category,
    stack: "Next.js · React",
    href: p.url,
    image: p.name.toLowerCase(),
    alt: p.name + " public product homepage",
    cta: "Explore product",
  })),
  ...WEBSITE_DEMOS.map((d) => ({
    name: d.name,
    filters: ["Websites"],
    category: "Websites",
    status: "Concept Demo",
    detail:
      "An industry-specific design demonstration visitors can explore on its own public site.",
    industry: d.category,
    body: d.description,
    stack: "HTML · CSS",
    href: d.url,
    image: d.slug,
    alt: d.previewAlt,
    cta: "View live demo",
  })),
  ...simulations.map((s) => ({
    name: s.title,
    filters: ["AI & Automation"],
    category: "AI & Automation",
    status: "Working Prototype | Interactive Simulation",
    body: s.description,
    industry: s.industry,
    detail: s.steps.join(" · "),
    stack: "React · TypeScript",
    href: "#demo-" + s.id,
    image: "",
    alt: "",
    cta: "Try simulation",
  })),
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All Projects");
  const [all, showAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const matches = projects.filter(
    (p) => filter === categories[0] || p.filters.includes(filter),
  );
  const shown = all || filter !== categories[0] ? matches : matches.slice(0, 3);
  return (
    <section id="work" className="studio-section work-section">
      <div className="studio-wrap">
        <p className="overline">Our work</p>
        <div className="section-intro">
          <h2>
            Selected Work &amp; <em>Product Demonstrations</em>
          </h2>
          <p>
            Explore our software contributions, in-house products and design
            demonstrations across different industries.
          </p>
        </div>
        <div className="portfolio-filters" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              aria-pressed={filter === c}
              key={c}
              onClick={() => {
                setFilter(c);
                showAll(false);
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {shown.map((p) => {
            const featured = p.name === "iLoveSurprises";
            return (
              <article
                key={p.name}
                className={"project " + (featured ? "featured" : "")}
              >
                {p.image ? (
                  <a
                    data-project={p.name}
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className={"project-art tone-" + p.image}
                    aria-label={"Open " + p.name + " in a new tab"}
                  >
                    <div
                      className={
                        p.name === "Allocira" ? "screen tablet" : "screen"
                      }
                    >
                      <div className="browser-bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </div>
                      <Image
                        src={"/images/demos/" + p.image + ".webp"}
                        alt={p.alt}
                        width={1280}
                        height={880}
                        sizes="(max-width:760px) 85vw, 42vw"
                      />
                    </div>
                    {featured && (
                      <div className="phone">
                        <Image
                          src="/images/demos/gifts-mobile.webp"
                          alt="Mobile view of the iLoveSurprises storefront"
                          width={393}
                          height={800}
                          sizes="140px"
                        />
                      </div>
                    )}
                  </a>
                ) : (
                  <a
                    className="simulation-art"
                    href={p.href}
                    onClick={() =>
                      track(EVENTS.projectClick, { project: p.name })
                    }
                  >
                    <Icon name="stages" />
                    <span>Workflow preview</span>
                    <strong>
                      {simulations.find((s) => s.title === p.name)?.steps[0]}
                    </strong>
                    <Icon name="down" />
                    <strong>
                      {simulations
                        .find((s) => s.title === p.name)
                        ?.steps.at(-1)}
                    </strong>
                  </a>
                )}
                <div className="project-copy">
                  <div className="project-meta">
                    <span>{p.category}</span>
                    {p.status}
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.body}</p>
                  <small>
                    {p.industry}
                    {p.stack && " · " + p.stack}
                  </small>
                  <div className="project-links">
                    {p.image && (
                      <button
                        className="text-link"
                        onClick={(e) => {
                          trigger.current = e.currentTarget;
                          setSelected(p);
                          dialog.current?.showModal();
                          track(EVENTS.projectClick, { project: p.name });
                        }}
                      >
                        View Project Details <Icon />
                      </button>
                    )}
                    <a
                      className="text-link"
                      href={p.href}
                      data-project={p.image ? p.name : undefined}
                      target={p.image ? "_blank" : undefined}
                      rel={p.image ? "noreferrer" : undefined}
                      onClick={() => {
                        if (!p.image)
                          track(EVENTS.projectClick, { project: p.name });
                      }}
                    >
                      {p.image && !featured ? "Live Preview" : p.cta} <Icon />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="sr-only" role="status">
          {shown.length} {shown.length === 1 ? "project" : "projects"} shown.
        </p>
        <dialog
          ref={dialog}
          aria-labelledby="project-dialog-title"
          className="project-dialog"
          onClose={() => trigger.current?.focus()}
        >
          {selected && (
            <>
              <button
                className="dialog-close"
                aria-label="Close project details"
                onClick={() => dialog.current?.close()}
              >
                <Icon name="close" />
              </button>
              <p className="overline">
                {selected.name === "iLoveSurprises"
                  ? "Client Project Contribution"
                  : selected.status}
              </p>
              <h3 id="project-dialog-title">{selected.name}</h3>
              <p>{selected.body}</p>
              <p>{selected.detail}</p>
              <small>
                {selected.industry}
                {selected.stack && " · " + selected.stack}
              </small>
              <p>
                <a
                  className="text-link"
                  data-project={selected.name}
                  target="_blank"
                  rel="noreferrer"
                  href={selected.href}
                >
                  {selected.cta} <Icon />
                </a>
              </p>
            </>
          )}
        </dialog>
        {filter === categories[0] && (
          <button
            className="action action-line show-projects"
            onClick={() => showAll(!all)}
          >
            {all
              ? "Show featured projects"
              : "Show all " + projects.length + " projects"}{" "}
            <span aria-hidden="true">{all ? "−" : "+"}</span>
          </button>
        )}
      </div>
    </section>
  );
}
