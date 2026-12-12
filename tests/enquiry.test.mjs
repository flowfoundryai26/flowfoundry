import test from "node:test";
import assert from "node:assert/strict";
import {
  validateEnquiry,
  formatEnquiry,
  budgetRanges,
} from "../src/lib/enquiry.ts";
import { regionalCurrency } from "../src/lib/countries.ts";
import { resolveBookingUrl } from "../src/lib/booking.ts";

const minimum = {
  name: "Sample Visitor",
  email: "sample@gmail.com",
  requirements: "Build a booking website.",
};
test("the minimum personal-email enquiry omits every optional field", () => {
  assert.deepEqual(validateEnquiry(minimum).errors, {});
  assert.deepEqual(Object.keys(validateEnquiry({}).errors), [
    "name",
    "email",
    "requirements",
  ]);
  assert.doesNotMatch(
    formatEnquiry(validateEnquiry(minimum).values),
    /Currency|Company|Phone/,
  );
});
test("rejects malformed addresses, non-text, long fields and phone punctuation", () => {
  for (const [field, value] of [
    ["email", "sample@example.com\nbcc:me"],
    ["phone", "()"],
    ["requirements", "a".repeat(4001)],
    ["company", {}],
    ["service", "unknown"],
  ]) {
    assert.ok(validateEnquiry({ ...minimum, [field]: value }).errors[field]);
  }
});
test("budget must belong to the selected currency", () => {
  for (const [currency, options] of Object.entries(budgetRanges))
    for (const budget of [...options, "Let's discuss"]) {
      assert.deepEqual(
        validateEnquiry({ ...minimum, budget, currency }).errors,
        {},
      );
    }
  assert.ok(
    validateEnquiry({ ...minimum, currency: "GBP", budget: "Under $1,000" })
      .errors.budget,
  );
  assert.ok(validateEnquiry({ ...minimum, currency: "CAD" }).errors.currency);
  assert.deepEqual(
    validateEnquiry({ ...minimum, budget: "₹15 lakh or more" }).errors,
    {},
  );
});
test("regional currencies include local defaults and an international fallback", () => {
  assert.deepEqual(["IN", "GB", "FR", "AU", "US", "BR"].map(regionalCurrency), [
    "INR",
    "GBP",
    "EUR",
    "AUD",
    "USD",
    "USD",
  ]);
});
test("booking links require an HTTPS page on a supported scheduling provider", () => {
  for (const input of [
    undefined,
    "",
    "https://cal.com",
    "http://cal.com/demo",
    "https://cal.com.example.com/demo",
    "https://user@cal.com/demo",
    "javascript:alert(1)",
  ])
    assert.equal(resolveBookingUrl(input), null);
  for (const url of [
    "https://cal.com/flowfoundry/discovery",
    "https://calendly.com/flowfoundry/discovery",
  ])
    assert.equal(resolveBookingUrl(url), url);
});
