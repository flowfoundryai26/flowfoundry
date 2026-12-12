"use client";
import { useEffect, useState } from "react";
import EnquiryLink from "./EnquiryLink";
import { EVENTS, track } from "@/lib/analytics";
import Image from "next/image";
import { services } from "@/lib/studio";

export default function ServiceDirectory() {
  const [selected, select] = useState<string | null>(services[0].id);
  useEffect(() => {
    function followHash() {
      const target = services.find((s) => "#service-" + s.id === location.hash);
      if (target) select(target.id);
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);
  const visible = services.find((s) => s.id === selected) || services[0];
  return (
    <section className="studio-section services-section" id="services">
      <div className="studio-wrap">
        <p className="overline">Our services</p>
        <h2>
          What we <em>build.</em>
        </h2>
        <div className="service-layout">
          <div className="service-photo">
            <Image
              key={visible.photo}
              src={"/images/studio/" + visible.photo + ".webp"}
              alt={visible.alt}
              fill
              sizes="(max-width: 760px) 100vw, 40vw"
            />
            <div className="photo-label">{visible.title}</div>
          </div>
          <div>
            {services.map((s, i) => (
              <article
                id={"service-" + s.id}
                key={s.id}
                className={
                  "service-entry " + (selected === s.id ? "selected" : "")
                }
              >
                <h3>
                  <button
                    aria-expanded={selected === s.id}
                    aria-controls={"details-" + s.id}
                    onClick={() => {
                      if (selected !== s.id)
                        track(EVENTS.serviceSelected, {
                          service: s.id,
                          source: "directory",
                        });
                      select(selected === s.id ? null : s.id);
                    }}
                  >
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    {s.title}
                    <span aria-hidden="true">
                      {selected === s.id ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={"details-" + s.id}
                  hidden={selected !== s.id}
                  className="service-body"
                >
                  <p>{s.body}</p>
                  <p>{s.problem}</p>
                  <h4>Typical deliverables</h4>
                  <ul className="deliverables">
                    {s.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <p>
                    <strong>Example</strong> · {s.example}
                  </p>
                  <EnquiryLink service={s.title}>{s.cta}</EnquiryLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
