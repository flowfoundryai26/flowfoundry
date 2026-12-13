import { SITE, waLink } from "@/lib/site";
import Icon from "./Icon";

export default function ContactButtons({
  subject,
  message,
}: {
  subject: string;
  message: string;
}) {
  const email = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(message);

  return (
    <div className="hero-actions contact-actions">
      <a className="action action-blue" href={email}>
        Email us <Icon />
      </a>
      <a className="action action-dark" href={waLink(message)} target="_blank" rel="noopener noreferrer">
        Chat on WhatsApp <Icon />
      </a>
    </div>
  );
}
