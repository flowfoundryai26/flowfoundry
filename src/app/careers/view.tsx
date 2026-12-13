"use client";
import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { internshipTracks } from "@/lib/careers-config";
import ContactButtons from "@/components/ContactButtons";
import { Heading, Photo } from "@/components/ProgramEditorial";

const groups = [
  "All tracks",
  "Engineering",
  "AI & data",
  "Design & product",
] as const;
export default function CareersView({
  initialTrack,
  openIds,
  children,
}: {
  initialTrack: string;
  openIds: readonly string[];
  children: ReactNode;
}) {
  const [filter, setFilter] = useState<string>("All tracks");
  const [track, setTrack] = useState(initialTrack);
  const reduceMotion = useReducedMotion();
  const visible = internshipTracks.filter(
    (t) => filter === "All tracks" || t.discipline === filter,
  );
  const closed = !openIds.length;
  const selectedTrack = internshipTracks.find((item) => item.id === track && openIds.includes(item.id));
  const topic = selectedTrack?.title ?? "Internship";
  return (
    <>
      <section className="program-section" id="internships">
        <div className="studio-wrap">
          <Heading label="Internship opportunities">
            Find your <em>learning track.</em>
          </Heading>
          <div
            className="program-filters"
            role="group"
            aria-label="Filter by discipline"
          >
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={filter === g}
                onClick={() => setFilter(g)}
              >
                {g}
              </button>
            ))}
          </div>
          <span role="status" className="sr-only">
            {visible.length} tracks displayed
          </span>
          <div className="track-grid">
            {visible.map((t, i) => (
              <motion.article
                key={t.id}
                className="track-card"
                initial={false}
                whileInView={reduceMotion ? undefined : { y: [9, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 0.38, delay: (i % 3) * 0.07 }}
              >
                <Photo
                  src={"careers/" + t.image}
                  alt={t.alt}
                  sizes="(max-width: 680px) 90vw, (max-width: 1050px) 45vw, 31vw"
                />
                <div className="track-meta">
                  <span>3 Months · Unpaid</span>
                  <span>
                    {openIds.includes(t.id)
                      ? "Applications open"
                      : "Applications closed"}
                  </span>
                </div>
                <h3>{t.title}</h3>
                <p>{t.focus}</p>
                <p className="track-skills">
                  <strong>Foundational skills</strong>
                  {t.skills.join(" · ")}
                </p>
                <details className="track-detail">
                  <summary>Example learning assignment</summary>
                  <p>{t.assignment}</p>
                </details>
                {openIds.includes(t.id) ? (
                  <a
                    href="#apply"
                    className="text-link"
                    onClick={() => setTrack(t.id)}
                  >
                    Apply Now <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button className="track-unavailable" type="button" disabled>
                    Apply Now
                  </button>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      {children}
      <section className="program-section program-tint" id="apply">
        <div className="studio-wrap program-split">
          <div>
            <Heading label="Internship enquiries">
              Ask about <em>{selectedTrack?.title ?? "internships"}.</em>
            </Heading>
            <p>
              {closed
                ? "Applications are currently closed. You can email or WhatsApp us with questions about the three-month unpaid program."
                : "For an open track, tell us which role interests you and when you’re available. We’ll explain the next steps for the three-month unpaid program."}
            </p>
          </div>
          <ContactButtons
            subject={topic + " enquiry"}
            message={"Hi FlowFoundry, I have a question about " + (selectedTrack ? "the " + selectedTrack.title + " track." : "your three-month unpaid internship program.")}
          />
        </div>
      </section>
    </>
  );
}
