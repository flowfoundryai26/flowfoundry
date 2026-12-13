"use client";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { candidateFields, candidateInput } from "@/lib/careers/application";
import {
  internshipAcknowledgment,
  internshipTracks,
} from "@/lib/careers-config";
import { Heading, Photo } from "@/components/ProgramEditorial";

const groups = [
  "All tracks",
  "Engineering",
  "AI & data",
  "Design & product",
] as const;
const fieldGroups = [
  ["Personal information", 0, 5],
  ["Education", 5, 8],
  ["Technical profile", 8, 12],
  ["Availability", 12, 14],
  ["Additional information", 14, 16],
] as const;

export default function CareersView({
  initialTrack,
  openIds,
  message,
  children,
}: {
  initialTrack: string;
  openIds: readonly string[];
  message: string;
  children: ReactNode;
}) {
  const [filter, setFilter] = useState<string>("All tracks");
  const [track, setTrack] = useState(initialTrack);
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const lock = useRef(false);
  const reduceMotion = useReducedMotion();
  const visible = internshipTracks.filter(
    (t) => filter === "All tracks" || t.discipline === filter,
  );
  const closed = !openIds.length;
  function selectTrack(id: string) {
    setTrack(id);
    setStatus("");
    setErrors({});
    document
      .querySelector<HTMLSelectElement>("#application-track")
      ?.focus({ preventScroll: true });
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (closed || lock.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    function invalid(issues: Record<string, string>) {
      setErrors(issues);
      setStatus("Please review the highlighted fields.");
      const control = form.elements.namedItem(Object.keys(issues)[0]);
      if (control instanceof HTMLElement) control.focus();
    }
    const result = candidateInput(data, openIds);
    if (Object.keys(result.errors).length) return invalid(result.errors);
    lock.current = true;
    setSending(true);
    setErrors({});
    setStatus("");
    try {
      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: data,
      });
      const result = await response.json().catch(() => ({}));
      if (result.errors) return invalid(result.errors);
      if (!response.ok || result.success !== true || !result.applicationId)
        throw new Error(
          result.message ||
            "Submission could not be confirmed. Please try again.",
        );
      setStatus(
        "Application received. Your reference is " + result.applicationId + ".",
      );
      form.reset();
    } catch (error) {
      setStatus(
        error instanceof TypeError
          ? "Connection interrupted. Your application details are still here."
          : (error as Error).message,
      );
    } finally {
      lock.current = false;
      setSending(false);
    }
  }
  function fieldIssue(name: string) {
    return (
      errors[name] && (
        <small className="field-error" id={"issue-" + name}>
          {errors[name]}
        </small>
      )
    );
  }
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
                    onClick={() => selectTrack(t.id)}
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
            <Heading label="Internship application">
              Apply for a <em>learning track.</em>
            </Heading>
            <p>
              Three months · Unpaid. Review the learning objectives and terms
              before sharing your details.
            </p>
            {closed && <p className="intake-notice">{message}</p>}
          </div>
          <form className="program-form" onSubmit={submit}>
            <fieldset disabled={closed || sending}>
              <legend className="sr-only">Internship application fields</legend>
              <label>
                Preferred internship track
                <select
                  id="application-track"
                  name="trackId"
                  required
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                >
                  <option value="">Choose a track</option>
                  {internshipTracks.map((t) => (
                    <option
                      key={t.id}
                      value={t.id}
                      disabled={!openIds.includes(t.id)}
                    >
                      {t.title}
                      {openIds.includes(t.id) ? "" : " (closed)"}
                    </option>
                  ))}
                </select>
                {fieldIssue("trackId")}
              </label>
              {fieldGroups.map(([label, start, end]) => (
                <fieldset key={label}>
                  <legend>{label}</legend>
                  <div className="program-fields">
                    {candidateFields.slice(start, end).map((f) => {
                      const props = {
                        name: f.name,
                        required: !f.optional,
                        maxLength: f.max,
                        autoComplete: f.autoComplete,
                        "aria-invalid": !!errors[f.name],
                        "aria-describedby": errors[f.name]
                          ? "issue-" + f.name
                          : undefined,
                      };
                      return (
                        <label
                          className={f.multiline ? "wide-field" : ""}
                          key={f.name}
                        >
                          {f.label}
                          {f.multiline ? (
                            <textarea {...props} rows={3} />
                          ) : (
                            <input {...props} type={f.type ?? "text"} />
                          )}
                          {fieldIssue(f.name)}
                        </label>
                      );
                    })}
                  </div>
                  {label === "Technical profile" && (
                    <label>
                      Résumé (PDF, up to 3 MB)
                      <input
                        type="file"
                        name="resume"
                        accept=".pdf,application/pdf"
                        required
                        aria-describedby={
                          errors.resume ? "issue-resume" : undefined
                        }
                      />
                      {fieldIssue("resume")}
                    </label>
                  )}
                </fieldset>
              ))}
              <label hidden>
                Leave empty
                <input name="website_hp" tabIndex={-1} autoComplete="off" />
              </label>
              <label className="program-consent">
                <input
                  type="checkbox"
                  name="acknowledgment"
                  value="yes"
                  required
                />
                <span>{internshipAcknowledgment}</span>
              </label>
              {fieldIssue("acknowledgment")}
              <label className="program-consent">
                <input
                  type="checkbox"
                  name="privacyConsent"
                  value="yes"
                  required
                />
                <span>
                  I agree to FlowFoundry processing my application as described
                  in the <Link href="/privacy">Privacy Policy</Link>.
                </span>
              </label>
              {fieldIssue("privacyConsent")}
              <button
                className="action action-blue"
                disabled={closed || sending}
              >
                {closed
                  ? "Applications closed"
                  : sending
                    ? "Submitting application…"
                    : "Submit internship application"}
              </button>
            </fieldset>
            <p role="status">{status}</p>
          </form>
        </div>
      </section>
    </>
  );
}
