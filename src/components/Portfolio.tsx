"use client";
import { useState } from "react";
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
};
const projects: Project[] = [
  {
    name: "iLoveSurprises",
    filters: ["E-commerce"],
    category: "E-commerce",
    status: "Live storefront",
    body: "A gifts and surprises storefront where shoppers can explore reveal candles, jewellery and bath gifts by collection. FlowFoundry’s earlier project scope covered referral tracking and affiliate commission software.",
    stack: "JavaScript",
    href: "https://ilovesurprises.com/",
    image: "ilovesurprises",
    alt: "The live iLoveSurprises storefront on desktop",
    cta: "Visit Live Website",
  },
  ...PRODUCTS.map((p) => ({
    name: p.name,
    filters:
      p.name === "Orivyntra"
        ? ["Custom Software", "AI & Automation"]
        : p.name === "Allocira"
          ? ["SaaS"]
          : ["Custom Software"],
    category: p.name === "Allocira" ? "SaaS" : "Custom Software",
    status: "Internal product · " + p.status,
    body: p.description,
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
    status: d.status,
    body: d.description,
    stack: "HTML · CSS",
    href: d.url,
    image: d.slug,
    alt: d.previewAlt,
    cta: "View live demo",
  })),
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All Projects");
  const [all, showAll] = useState(false);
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
            Selected <em>work.</em>
          </h2>
          <p>
            Explore working products, storefront experiences and
            industry-specific design demonstrations.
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
                <a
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
                <div className="project-copy">
                  <div className="project-meta">
                    <span>{p.category}</span>
                    {p.status}
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.body}</p>
                  <small>{p.stack}</small>
                  <a
                    className="text-link"
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.cta} ↗
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <p className="sr-only" role="status">
          {shown.length} projects shown.
        </p>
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
