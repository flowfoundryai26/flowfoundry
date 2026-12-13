import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";

export function Photo({
  src,
  alt,
  className = "",
  hero = false,
  sizes = "(max-width: 760px) 92vw, 42vw",
}: {
  src: string;
  alt: string;
  className?: string;
  hero?: boolean;
  sizes?: string;
}) {
  return (
    <div className={"program-photo " + className}>
      <Image
        src={"/images/" + src + ".webp"}
        alt={alt}
        fill
        sizes={sizes}
        preload={hero}
      />
    </div>
  );
}

export function Action({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      className={secondary ? "text-link" : "action action-blue"}
      href={href}
    >
      {children}
      <Icon />
    </Link>
  );
}

export function ProgramHero({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  image,
  alt,
  caption,
  note,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  primary: [string, string];
  secondary: [string, string];
  image: string;
  alt: string;
  caption: string;
  note: ReactNode;
}) {
  return (
    <section className="program-hero">
      <div className="studio-wrap program-hero-grid">
        <div className="program-hero-copy">
          <p className="overline">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="program-lede">{description}</p>
          <div className="hero-actions">
            <Action href={primary[1]}>{primary[0]}</Action>
            <Action secondary href={secondary[1]}>
              {secondary[0]}
            </Action>
          </div>
          <div className="program-note">{note}</div>
        </div>
        <figure className="program-hero-art">
          <Photo src={image} alt={alt} hero />
          <figcaption>{caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Heading({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <header className="program-heading">
      <p className="overline">{label}</p>
      <h2>{children}</h2>
    </header>
  );
}

export function Timeline({
  label,
  title,
  steps,
  id,
}: {
  label: string;
  title: ReactNode;
  steps: readonly (readonly [string, string])[];
  id?: string;
}) {
  return (
    <section id={id} className="program-section program-tint">
      <div className="studio-wrap program-split">
        <Heading label={label}>{title}</Heading>
        <ol className="program-timeline">
          {steps.map(([heading, body], i) => (
            <li key={heading}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{heading}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Questions({
  items,
}: {
  items: readonly { q: string; a: string }[];
}) {
  return (
    <section className="program-section">
      <div className="studio-wrap program-split">
        <Heading label="Frequently asked questions">
          Before you <em>apply.</em>
        </Heading>
        <div className="program-questions">
          {items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCall({
  children,
  text,
  button,
}: {
  children: ReactNode;
  text?: string;
  button: string;
}) {
  return (
    <section className="program-final">
      <div className="studio-wrap">
        <h2>{children}</h2>
        {text && <p>{text}</p>}
        <Action href="#apply">{button}</Action>
      </div>
    </section>
  );
}
