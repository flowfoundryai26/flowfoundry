import { getTransporter } from "@/lib/mail";
import type { ApplicationRecord } from "./types";

function recruiter() {
  return (
    process.env.RECRUITMENT_EMAIL ||
    process.env.CONTACT_EMAIL ||
    "info@flowfoundryai.in"
  );
}

export async function sendApplicantConfirmation(app: ApplicationRecord) {
  const transport = getTransporter();
  if (!transport) return;
  await transport.sendMail({
    from: process.env.SMTP_USER,
    to: app.email,
    replyTo: recruiter(),
    subject: "FlowFoundry internship application received · " + app.id,
    text: [
      "Hello " + app.fullName + ",",
      "We received your application for " + app.trackTitle + ".",
      "Your reference is " + app.id + ".",
      "This is a three-month unpaid, learning-focused internship. We will contact shortlisted applicants about next steps.",
      "FlowFoundry AI Solutions",
    ].join("\n\n"),
  });
}

export async function sendRecruiterNotification(
  app: ApplicationRecord,
  resume: Buffer,
) {
  const transport = getTransporter();
  if (!transport) return;
  await transport.sendMail({
    from: process.env.SMTP_USER,
    to: recruiter(),
    replyTo: app.email,
    subject: "Internship application · " + app.trackTitle + " · " + app.id,
    text: [
      app.fullName,
      app.email,
      app.phone,
      [app.city, app.country].join(", "),
      [app.college, app.degree, app.graduationYear].join(" · "),
      "Track: " + app.trackTitle,
      "Skills: " + app.technicalSkills,
      app.githubUrl,
      app.linkedinUrl,
      app.portfolioUrl,
      "Availability: " + app.weeklyAvailability,
      "Joining date: " + app.preferredStartDate,
      "Motivation: " + app.motivationStatement,
      "Project experience: " + app.projectExperience,
      "Unpaid program and privacy terms acknowledged. Reference: " + app.id,
    ]
      .filter(Boolean)
      .join("\n\n"),
    attachments: [
      {
        filename: app.id + ".pdf",
        content: resume,
        contentType: "application/pdf",
      },
    ],
  });
}
