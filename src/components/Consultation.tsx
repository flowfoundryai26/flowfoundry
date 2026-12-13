"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import ContactButtons from "./ContactButtons";

export default function Consultation() {
  const [service, setService] = useState("");
  useEffect(() => {
    function selectService(event: Event) {
      const title = (event as CustomEvent<string>).detail;
      if (typeof title === "string") setService(title);
    }
    window.addEventListener("enquiry-service", selectService);
    return () => window.removeEventListener("enquiry-service", selectService);
  }, []);

  return (
    <section id="contact" className="studio-section contact-section">
      <div className="studio-wrap contact-grid">
        <div className="contact-intro">
          <p className="overline">Contact</p>
          <h2>Let&apos;s Discuss <em>Your Project.</em></h2>
          <p>Tell us what you would like to build or improve. We’ll review your requirements and discuss the next steps.</p>
          {service && <p>Enquiry about {service}</p>}
          <ContactButtons
            subject={service ? service + " enquiry" : "Project enquiry"}
            message={service ? "Hi FlowFoundry, I’d like to discuss " + service + "." : "Hi FlowFoundry, I’d like to discuss a project."}
          />
          <p>Greater Vijayawada, Andhra Pradesh, India</p>
        </div>
        <Image
          className="editorial-image"
          src="/images/studio/meeting-corner.webp"
          alt="Two chairs around a small table beside a sunlit window"
          width={1200}
          height={800}
          sizes="(max-width: 760px) 92vw, 48vw"
        />
      </div>
    </section>
  );
}
