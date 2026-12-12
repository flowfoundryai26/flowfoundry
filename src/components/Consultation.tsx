"use client";
import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import {
  budgets,
  fields,
  formatEnquiry,
  parseEnquiry,
  serviceOptions,
} from "@/lib/enquiry";
import { EVENTS, track } from "@/lib/analytics";
import { SITE, waLink } from "@/lib/site";

export default function Consultation() {
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "error">(
    "ready",
  );
  const [message, setMessage] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const sending = useRef(false);
  function readValues() {
    if (!form.current?.reportValidity()) return null;
    const data = parseEnquiry(Object.fromEntries(new FormData(form.current)));
    if (!data) {
      setStatus("error");
      setMessage("Please check your email and complete each field.");
    }
    return data;
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending.current) return;
    const data = readValues();
    if (!data) return;
    sending.current = true;
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok || result.accepted !== true)
        throw new Error(
          result.error || "Please try again or use WhatsApp below.",
        );
      track(EVENTS.contactFormSubmit, {
        channel: "email",
        service: data.service,
      });
      setStatus("sent");
      setMessage(
        "Thank you. Our mail server accepted your enquiry. We’ll reply to the email address you provided.",
      );
      form.current?.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof TypeError
          ? "Connection interrupted. Please try again or use WhatsApp below."
          : err instanceof Error
            ? err.message
            : "Delivery could not be confirmed.",
      );
    } finally {
      sending.current = false;
    }
  }
  function handoff(channel: "email" | "whatsapp") {
    const data = readValues();
    if (!data) return;
    const body = formatEnquiry(data);
    if (channel === "whatsapp") {
      track(EVENTS.whatsappClick);
      window.open(waLink(body), "_blank", "noopener,noreferrer");
    } else {
      window.location.href =
        "mailto:" +
        SITE.email +
        "?subject=Consultation%20enquiry&body=" +
        encodeURIComponent(body);
    }
    setStatus("ready");
    setMessage(
      "Your draft is ready. Complete sending in " +
        (channel === "email" ? "your email app." : "WhatsApp."),
    );
  }
  return (
    <section id="contact" className="studio-section contact-section">
      <div className="studio-wrap contact-grid">
        <div>
          <p className="overline">Contact</p>
          <h2>
            Let’s Build Something <em>Exceptional</em> Together.
          </h2>
          <p>
            Tell us what you’re building, where the work slows down and what a
            better outcome would look like.
          </p>
          <a className="contact-email" href={"mailto:" + SITE.email}>
            {SITE.email} ↗
          </a>
          <p>
            Greater Vijayawada,
            <br />
            Andhra Pradesh, India
          </p>
          <Image
            className="editorial-image"
            src="/images/studio/meeting-corner.webp"
            alt="Two chairs around a small table beside a sunlit window"
            width={1200}
            height={800}
            sizes="(max-width: 760px) 92vw, 40vw"
          />
        </div>
        <form ref={form} onSubmit={submit} className="consult-form">
          <div className="fields-grid">
            {(["name", "email", "company", "country"] as const).map(
              (key, i) => (
                <label key={key}>
                  {fields[key][0]}
                  <input
                    required
                    name={key}
                    maxLength={fields[key][1]}
                    type={key === "email" ? "email" : "text"}
                    autoComplete={
                      ["name", "email", "organization", "country-name"][i]
                    }
                  />
                </label>
              ),
            )}
            <label>
              Service required
              <select name="service" required defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {serviceOptions.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Estimated project budget
              <select name="budget" required defaultValue="">
                <option value="" disabled>
                  Select a range
                </option>
                {budgets.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Project requirements
            <textarea
              required
              name="requirements"
              rows={4}
              maxLength={4000}
              placeholder="What would you like to build or improve?"
            />
          </label>
          <button
            className="action action-blue"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending enquiry…" : "Send Enquiry"}{" "}
            <span aria-hidden="true">↗</span>
          </button>
          <p
            role="status"
            aria-live="polite"
            className={"form-status " + status}
          >
            {message}
          </p>
          <div className="handoff">
            Send these details via{" "}
            <button type="button" onClick={() => handoff("whatsapp")}>
              WhatsApp
            </button>{" "}
            or{" "}
            <button type="button" onClick={() => handoff("email")}>
              your email app
            </button>
            .
          </div>
        </form>
      </div>
    </section>
  );
}
