import { Action, Heading, Photo } from "./ProgramEditorial";

export function FounderPromotion() {
  return (
    <section className="program-section program-promo">
      <div className="studio-wrap program-feature">
        <Photo
          src="founder-program/founder-program-homepage"
          alt="Two business professionals discussing a project across a meeting table"
        />
        <div>
          <Heading label="Personalized technology partnership">
            Your Vision. <em>Direct Founder Involvement.</em>
          </Heading>
          <p>
            Collaborate directly with FlowFoundry&apos;s founder and technical
            leadership to discover, design and develop technology solutions
            aligned with your business goals.
          </p>
          <ul className="program-benefit-lines">
            <li>Direct founder communication.</li>
            <li>Personalized technical strategy.</li>
            <li>Transparent project delivery.</li>
          </ul>
          <Action href="/founder-led-program">
            Explore Founder-Led Program
          </Action>
        </div>
      </div>
    </section>
  );
}

export function CareersPromotion() {
  return (
    <section className="program-section program-tint">
      <div className="studio-wrap program-feature careers-promo">
        <div>
          <Heading label="Build your future with us">
            More Than an Internship. <em>A Learning Journey.</em>
          </Heading>
          <p>
            Explore our three-month unpaid internship program across software
            development, AI, automation, UI/UX design, product management and
            data engineering.
          </p>
          <ul className="program-tags">
            {[
              "3-Month Internship",
              "Unpaid Program",
              "Multiple Learning Tracks",
              "Practical Learning Opportunities",
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <Action href="/careers">Explore Careers</Action>
            <Action secondary href="/careers#internships">
              View Internship Opportunities
            </Action>
          </div>
        </div>
        <Photo
          src="careers/careers-homepage"
          alt="Learners comparing a paper prototype with a laptop"
        />
      </div>
    </section>
  );
}
