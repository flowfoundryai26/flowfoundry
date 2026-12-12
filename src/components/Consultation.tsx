"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect, type FormEvent } from "react";
import {
  budgetRanges,
  discuss,
  fields,
  formatEnquiry,
  serviceOptions,
  validateEnquiry,
  type Currency,
  type FieldErrors,
  type Field,
} from "@/lib/enquiry";
import {
  listCountries,
  regionalCurrency,
  browserCurrency,
} from "@/lib/countries";
import { EVENTS, track } from "@/lib/analytics";
import { SITE, waLink } from "@/lib/site";
import Icon from "./Icon";

export default function Consultation() {
  const form = useRef<HTMLFormElement>(null);
  const [countries, setCountries] = useState<ReturnType<typeof listCountries>>(
    [],
  );
  const optional = useRef<HTMLDetailsElement>(null);
  const manualCurrency = useRef(false);
  const sending = useRef(false);
  const started = useRef(false);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "error">(
    "ready",
  );
  const [message, setMessage] = useState("");
  useEffect(() => {
    function initialize() {
      setCurrency(browserCurrency());
    }
    initialize();
    function selectService(event: Event) {
      const choice = (event as CustomEvent<string>).detail;
      if (!serviceOptions.includes(choice)) return;
      setService(choice);
      if (optional.current) optional.current.open = true;
    }
    window.addEventListener("enquiry-service", selectService);
    return () => window.removeEventListener("enquiry-service", selectService);
  }, []);
  function updateCurrency(value: Currency) {
    if (value !== currency) {
      setCurrency(value);
      setBudget("");
    }
  }
  function revealErrors(next: FieldErrors) {
    setErrors(next);
    const first = Object.keys(next)[0] as Field;
    const control = form.current?.elements.namedItem(first);
    if (control instanceof HTMLElement) {
      if (optional.current?.contains(control)) optional.current.open = true;
      control.focus();
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const input = Object.fromEntries(new FormData(event.currentTarget));
    const { values, errors: issues } = validateEnquiry(input);
    if (Object.keys(issues).length) {
      revealErrors(issues);
      setStatus("error");
      setMessage("Please review the highlighted fields.");
      return;
    }
    sending.current = true;
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: input.website }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.accepted !== true) {
        if (result.errors) revealErrors(result.errors);
        throw new Error(
          result.error ||
            "Delivery could not be confirmed. Please try again or contact us directly.",
        );
      }
      track(EVENTS.contactFormSubmit, {
        channel: "email",
        service: values.service,
      });
      form.current?.reset();
      setBudget("");
      setService("");
      started.current = false;
      setStatus("sent");
      setMessage(
        "Thank you for reaching out. We've received your enquiry and will contact you using the email address provided.",
      );
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof TypeError
          ? "Connection interrupted. Please try again or contact us directly."
          : error instanceof Error
            ? error.message
            : "Delivery could not be confirmed.",
      );
    } finally {
      sending.current = false;
    }
  }
  function attributes(key: Field) {
    return {
      id: "enquiry-" + key,
      name: key,
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? "error-" + key : undefined,
    };
  }
  function issue(key: Field) {
    return (
      errors[key] && (
        <small id={"error-" + key} className="field-error">
          {errors[key]}
        </small>
      )
    );
  }
  function input(
    key: "name" | "email" | "company" | "phone" | "country",
    autoComplete: string,
    required = false,
  ) {
    return (
      <label>
        {fields[key][0]} <small>({required ? "required" : "optional"})</small>
        <input
          {...attributes(key)}
          required={required}
          maxLength={fields[key][1]}
          type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
          autoComplete={autoComplete}
          onFocus={
            key === "country"
              ? () => {
                  if (!countries.length) setCountries(listCountries());
                }
              : undefined
          }
          list={key === "country" ? "country-options" : undefined}
          onChange={
            key === "country"
              ? (event) => {
                  const found = countries.find(
                    (c) =>
                      c.name.toLowerCase() ===
                      event.target.value.trim().toLowerCase(),
                  );
                  if (found && !manualCurrency.current)
                    updateCurrency(regionalCurrency(found.code));
                }
              : undefined
          }
        />
        {issue(key)}
      </label>
    );
  }
  function draft(channel: "whatsapp" | "email", link: HTMLAnchorElement) {
    const raw = Object.fromEntries(new FormData(form.current ?? undefined));
    const { values } = validateEnquiry(raw);
    const body = formatEnquiry(values);
    link.href =
      channel === "whatsapp"
        ? waLink(body || undefined)
        : "mailto:" +
          SITE.email +
          (body
            ? "?subject=Project%20enquiry&body=" + encodeURIComponent(body)
            : "");
  }
  return (
    <section id="contact" className="studio-section contact-section">
      <div className="studio-wrap contact-grid">
        <div className="contact-intro">
          <p className="overline">Contact</p>
          <h2>
            Let&apos;s Discuss <em>Your Project.</em>
          </h2>
          <p>
            Tell us what you would like to build or improve. We&apos;ll review
            your requirements and discuss the most suitable next steps.
          </p>
          <p>
            <a className="contact-email" href={"mailto:" + SITE.email}>
              {SITE.email}
            </a>
            <br />
            Greater Vijayawada, Andhra Pradesh, India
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
        <form
          ref={form}
          className="consult-form"
          noValidate
          onSubmit={submit}
          onFocus={() => {
            if (!started.current) {
              track(EVENTS.contactFormStart);
              started.current = true;
            }
          }}
          onInput={(e) => {
            if (e.target instanceof HTMLElement && "name" in e.target) {
              const key = e.target.name as Field;
              if (errors[key])
                setErrors((old) => ({ ...old, [key]: undefined }));
            }
            if (status !== "sending") {
              setStatus("ready");
              setMessage("");
            }
          }}
        >
          <div className="fields-grid">
            {input("name", "name", true)}
            {input("email", "email", true)}
          </div>
          <label>
            Project Requirements <small>(required)</small>
            <textarea
              {...attributes("requirements")}
              rows={4}
              maxLength={4000}
              required
              placeholder="What would you like to build or improve?"
            />
            {issue("requirements")}
          </label>
          <details ref={optional} className="optional-fields">
            <summary>
              Project details <small>(optional)</small>
            </summary>
            <div className="fields-grid">
              {input("company", "organization")}
              {input("country", "country-name")}
              <datalist id="country-options">
                {countries.map((c) => (
                  <option key={c.code} value={c.name} />
                ))}
              </datalist>
              {input("phone", "tel")}
              <label>
                Service Required <small>(optional)</small>
                <select
                  {...attributes("service")}
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    if (e.target.value)
                      track(EVENTS.serviceSelected, {
                        service: e.target.value,
                        source: "form",
                      });
                  }}
                >
                  <option value="">Choose a service</option>
                  {serviceOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                {issue("service")}
              </label>
              <label>
                Currency <small>(optional)</small>
                <select
                  {...attributes("currency")}
                  value={currency}
                  onChange={(e) => {
                    manualCurrency.current = true;
                    updateCurrency(e.target.value as Currency);
                  }}
                >
                  {Object.keys(budgetRanges).map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                {issue("currency")}
              </label>
              <label>
                Estimated Budget <small>(optional)</small>
                <select
                  {...attributes("budget")}
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  <option value="">Choose a range</option>
                  {[...budgetRanges[currency], discuss].map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
                {issue("budget")}
              </label>
            </div>
          </details>
          <div hidden>
            <label>
              Leave this field empty
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <p className="privacy-note">
            Read how we handle your details in our{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <button
            className="action action-blue"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending enquiry…" : "Send Project Enquiry"}{" "}
            <Icon />
          </button>
          <p
            role="status"
            aria-live="polite"
            className={"form-status " + status}
          >
            {message}
          </p>
          <div className="link-row">
            <a
              className="text-link"
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => draft("whatsapp", e.currentTarget)}
            >
              Chat on WhatsApp <Icon />
            </a>
            <a
              className="text-link"
              href={"mailto:" + SITE.email}
              onClick={(e) => draft("email", e.currentTarget)}
            >
              Email Us <Icon />
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
