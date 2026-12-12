import { bookingUrl } from "@/lib/booking";
import Icon from "./Icon";

export default function ConsultationLink({
  className,
  onClick,
}: {
  className: string;
  onClick?: () => void;
}) {
  return (
    <a
      className={className}
      href={bookingUrl ?? "/#contact"}
      data-consultation={bookingUrl ? "schedule" : "enquiry"}
      onClick={onClick}
      target={bookingUrl ? "_blank" : undefined}
      rel={bookingUrl ? "noreferrer" : undefined}
    >
      {bookingUrl ? "Book a Consultation" : "Request a Consultation"} <Icon />
    </a>
  );
}
