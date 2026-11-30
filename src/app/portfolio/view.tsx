"use client";

import { WEBSITE_DEMOS } from "@/lib/site";
import WebsiteDemoCard from "@/components/WebsiteDemoCard";
import ProductSection from "@/components/ProductSection";
import { Container, SectionHeading } from "@/components/ui";
import { CTA, PageHero } from "@/components/sections";

export default function PortfolioPage() {
  return (
    <div className="w-full overflow-x-clip">
      <PageHero
        eyebrow="Portfolio"
        title="Software products and website design"
        lede="Meet Ventrivon, Orivyntra and Allocira, then explore working website concepts for five industries."
        primaryCta={{ label: "Book consultation", href: "/contact" }}
        secondaryCta={{ label: "Website design demos", href: "#website-demos" }}
      />

      <ProductSection />

      <section id="website-demos" className="scroll-mt-20 w-full bg-surface-2 py-20 lg:py-24">
        <Container>
          <SectionHeading
            align="split"
            eyebrow="Concept demos"
            title="Website Design Showcase"
            lede="Explore website concepts we've designed to demonstrate modern digital experiences for businesses across different industries."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {WEBSITE_DEMOS.map((demo) => <WebsiteDemoCard key={demo.slug} demo={demo} />)}
          </div>
        </Container>
      </section>

      <CTA
        eyebrow="Your project"
        title="Have a project in mind?"
        lede="Tell us about the website, AI workflow, integration or software you want to build. We'll help you define the right next step."
        primary={{ label: "Book consultation", href: "/contact" }}
        secondary={{ label: "Explore solutions", href: "/solutions" }}
      />
    </div>
  );
}
