"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import type { Simulation } from "@/lib/simulations";
import { EVENTS, track } from "@/lib/analytics";
import EnquiryLink from "./EnquiryLink";
import Icon from "./Icon";
const WorkflowDemo = dynamic(() => import("./WorkflowDemo"), {
  loading: () => <p role="status">Opening workflow…</p>,
});
export default function DemoLauncher({
  simulation: s,
}: {
  simulation: Simulation;
}) {
  const [run, setRun] = useState(0);
  return (
    <article className="demo-panel" id={"demo-" + s.id}>
      <div className="demo-intro">
        <p className="overline">Interactive Simulation</p>
        <h3>{s.title}</h3>
        <p>{s.description}</p>
        <div className="demo-actions">
          <button
            className="action action-blue"
            onClick={() => {
              setRun((v) => v + 1);
              track(EVENTS.demoStarted, { demo: s.id });
            }}
          >
            {run ? "Restart Demo" : "Run Demo"} <Icon />
          </button>
          <EnquiryLink service={s.service}>
            Request Similar Automation
          </EnquiryLink>
        </div>
      </div>
      {run > 0 && <WorkflowDemo key={run} simulation={s} />}
    </article>
  );
}
