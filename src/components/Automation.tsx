import { simulations } from "@/lib/simulations";
import DemoLauncher from "./DemoLauncher";
export default function Automation() {
  return (
    <section className="studio-section automation-section" id="automation">
      <div className="studio-wrap">
        <p className="overline">Workflow demonstrations</p>
        <div className="section-intro">
          <h2>
            See Automation <em>in Action.</em>
          </h2>
          <p>
            Explore how intelligent automation can simplify everyday business
            operations.
          </p>
        </div>
        <p className="simulation-note">
          Each interactive simulation uses fictional records in your browser.
          Messages, bookings and CRM updates are previews.
        </p>
        <div className="demo-list">
          {simulations.map((s) => (
            <DemoLauncher key={s.id} simulation={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
