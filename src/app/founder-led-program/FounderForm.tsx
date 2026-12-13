"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  budgetRanges,
  discuss,
  serviceOptions,
  type Currency,
} from "@/lib/enquiry";
import {
  founderSource,
  validateFounderApplication,
} from "@/lib/founder-application";

const inputs = [
  ["name", "Full name", "text", "name", 120],
  ["email", "Business email", "email", "email", 254],
  ["phone", "Phone number", "tel", "tel", 32],
  ["company", "Company name", "text", "organization", 180],
  ["country", "Country", "text", "country-name", 100],
  ["industry", "Industry", "text", "off", 160],
  ["existingWebsite", "Existing website (optional)", "url", "url", 500],
  ["timeline", "Expected timeline", "text", "off", 180],
] as const;

export default function FounderForm() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [pending, setPending] = useState(false);
  const lock = useRef(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));
    const { errors } = validateFounderApplication(input);
    function invalid(issues: Record<string, string>) {
      const key = Object.keys(issues)[0];
      const control = form.elements.namedItem(key);
      if (control instanceof HTMLElement) control.focus();
      setFailed(true);
      setMessage(issues[key]);
    }
    if (Object.keys(errors).length) return invalid(errors);
    lock.current = true;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, source: founderSource }),
      });
      const result = await response.json().catch(() => ({}));
      if (result.errors) return invalid(result.errors);
      if (!response.ok || result.accepted !== true)
        throw new Error(
          result.error || "Delivery could not be confirmed. Please try again.",
        );
      form.reset();
      setCurrency("INR");
      setFailed(false);
      setMessage(
        "We received your Founder-Led Program application. We’ll use your business email to follow up.",
      );
    } catch (error) {
      setFailed(true);
      setMessage(
        error instanceof TypeError
          ? "Connection interrupted. Your details are still here."
          : (error as Error).message,
      );
    } finally {
      lock.current = false;
      setPending(false);
    }
  }
  return (
    <form className="program-form" onSubmit={submit}>
      <div className="program-fields">
        {inputs.map(([name, label, type, autoComplete, max]) => (
          <label key={name}>
            {label}
            <input
              name={name}
              type={type}
              autoComplete={autoComplete}
              maxLength={max}
              required={name !== "existingWebsite"}
            />
          </label>
        ))}
        <label>
          Required service
          <select required name="service" defaultValue="">
            <option disabled value="">
              Choose a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Budget currency
          <select
            name="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
          >
            {Object.keys(budgetRanges).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Estimated project budget
          <select key={currency} required name="budget" defaultValue="">
            <option disabled value="">
              Choose a range
            </option>
            {[...budgetRanges[currency], discuss].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Business challenges
        <textarea required name="challenges" maxLength={2000} rows={3} />
      </label>
      <label>
        Project requirements
        <textarea required name="requirements" maxLength={4000} rows={4} />
      </label>
      <label hidden>
        Leave empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="program-consent">
        <input type="checkbox" required name="privacyConsent" value="yes" />
        <span>
          I agree to FlowFoundry using these details to review my enquiry as
          described in the <Link href="/privacy">Privacy Policy</Link>.
        </span>
      </label>
      <button className="action action-blue" disabled={pending}>
        {pending ? "Sending application…" : "Submit program application"}
      </button>
      <p role="status" className={failed ? "field-error" : ""}>
        {message}
      </p>
    </form>
  );
}
