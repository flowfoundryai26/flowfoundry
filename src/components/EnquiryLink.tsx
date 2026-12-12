"use client";
import Icon from "./Icon";
export default function EnquiryLink({
  service,
  children,
}: {
  service: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#contact"
      data-consultation="enquiry"
      className="text-link"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("enquiry-service", { detail: service }),
        );
      }}
    >
      {children} <Icon />
    </a>
  );
}
