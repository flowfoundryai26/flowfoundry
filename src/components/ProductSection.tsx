import Image from "next/image";
import { PRODUCTS } from "@/lib/content/products";
import { ArrowUp, Badge, Button, Container, SectionHeading } from "./ui";

export default function ProductSection() {
  return (
    <section id="projects" aria-label="Products we're building" className="scroll-mt-20 bg-surface py-20 lg:py-24">
      <Container>
        <SectionHeading
          align="split"
          eyebrow="Built by FlowFoundry AI Solutions."
          title="Products We're Building"
          lede="We build purpose-driven software products designed to simplify complex business operations, improve efficiency, and solve real-world industry challenges."
        />
        <div className="mt-12 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:gap-7">
          {PRODUCTS.map((product) => (
            <article key={product.name} className="flex min-w-0 flex-col rounded-2xl border border-line bg-ink-2 p-6 hover:border-line-strong motion-safe:transition-[border-color,transform] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 xl:p-8">
              <div className="flex items-start justify-between gap-4">
                <Image src={product.logo} alt={product.logoAlt} width={64} height={64} className="shrink-0" />
                <Badge variant={product.status === "MVP" ? "live" : "dark"}>{product.status}</Badge>
              </div>
              <p className="mt-7 text-sm text-body">{product.category}</p>
              <h3 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-fg lg:text-4xl">{product.name}</h3>
              <p className="mt-4 flex-1 text-base leading-relaxed text-body">{product.description}</p>
              <div className="mt-7 border-t border-line pt-6">
                <h4 className="text-sm font-medium text-fg">{product.capabilityLabel}</h4>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-body marker:text-accent">
                  {product.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
                </ul>
              </div>
              <Button href={product.url} external variant="secondary" className="mt-8 self-start">
                Explore {product.name}<ArrowUp />
              </Button>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
