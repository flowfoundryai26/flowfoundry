"use client";
import { useState } from "react";
import type { Simulation } from "@/lib/simulations";
import { EVENTS, track } from "@/lib/analytics";
type Step = { message: string; options?: string[] };
function scenario(
  id: Simulation["id"],
  choices: Record<number, string>,
): Step[] {
  if (id === "reception") {
    const service = choices[1] || "Dental consultation",
      slot = choices[2] || "Tuesday, 10:00";
    return [
      {
        message:
          "A patient asks the sample clinic for an appointment this week.",
      },
      {
        message: "Which service would the patient like?",
        options: ["Dental consultation", "Routine cleaning"],
      },
      {
        message: "Choose an available time from the sample schedule.",
        options: ["Tuesday, 10:00", "Wednesday, 14:30", "Friday, 11:15"],
      },
      {
        message:
          "Sample booking confirmed for " +
          service.toLowerCase() +
          " on " +
          slot +
          " (clinic local time).",
      },
      {
        message:
          "Reminder preview: Your " +
          service.toLowerCase() +
          " is scheduled for " +
          slot +
          ". Please arrive ten minutes early.",
      },
    ];
  }
  if (id === "qualification") {
    const need = choices[1] || "Online shop",
      budget = choices[2] || "$2,500–$5,000",
      ready = budget !== "Still exploring";
    return [
      {
        message:
          "A boutique owner enquires about replacing a manual order process.",
      },
      {
        message: "What does the business need?",
        options: ["Online shop", "Order management software"],
      },
      {
        message: "What budget has the business set aside?",
        options: ["$2,500–$5,000", "$5,000–$10,000", "Still exploring"],
      },
      {
        message: ready
          ? "Budget supplied. Route this enquiry to discovery."
          : "Budget undecided. Route this enquiry to the planning queue.",
      },
      {
        message:
          "CRM preview · Sample boutique / " +
          need +
          " / " +
          budget +
          " / " +
          (ready ? "Discovery" : "Planning"),
      },
      {
        message: ready
          ? "Sales preview: A boutique has requested " +
            need.toLowerCase() +
            ". Review the budget and arrange a scoping call."
          : "Sales preview: Share a planning checklist and ask when the boutique expects to set a budget.",
      },
    ];
  }
  const reply = choices[3] || "Request a call";
  return [
    { message: "A sample buyer asks for a quote on a bulk gift order." },
    {
      message:
        "Schedule a check-in two business days after the quotation, if the buyer has yet to reply.",
    },
    {
      message:
        "Message preview: Have you had a chance to review the gift quotation? We can help with quantities or delivery dates.",
    },
    {
      message: "Choose the buyer’s reply.",
      options: ["Request a call", "Pause the order"],
    },
    {
      message:
        reply === "Request a call"
          ? "Lead status: Call requested. The next task is to arrange a conversation."
          : "Lead status: On hold. The scheduled follow-up sequence has stopped.",
    },
  ];
}
export default function WorkflowDemo({
  simulation: s,
}: {
  simulation: Simulation;
}) {
  const [index, setIndex] = useState(0),
    [choices, setChoices] = useState<Record<number, string>>({});
  const steps = scenario(s.id, choices),
    current = steps[index],
    last = index === steps.length - 1;
  return (
    <div className="workflow">
      <ol aria-label="Workflow progress">
        {s.steps.map((name, i) => (
          <li
            key={name}
            aria-current={i === index ? "step" : undefined}
            data-done={i < index}
          >
            {name}
          </li>
        ))}
      </ol>
      <div className="workflow-output">
        <div aria-live="polite" aria-atomic="true">
          <small>
            Step {index + 1} of {steps.length}
          </small>
          <h4>{s.steps[index]}</h4>
          <p>{current.message}</p>
        </div>
        {current.options && (
          <label>
            {s.steps[index]}
            <select
              value={choices[index] || current.options[0]}
              onChange={(e) =>
                setChoices((old) => ({ ...old, [index]: e.target.value }))
              }
            >
              {current.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        )}
        {last ? (
          <strong>Simulation complete</strong>
        ) : (
          <button
            className="action action-line"
            onClick={() => {
              setIndex(index + 1);
              if (index + 1 === steps.length - 1)
                track(EVENTS.demoCompleted, { demo: s.id });
            }}
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
