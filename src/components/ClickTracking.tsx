"use client";
import { useEffect } from "react";
import { EVENTS, track } from "@/lib/analytics";

export default function ClickTracking() {
  useEffect(() => {
    function clicked(event: MouseEvent) {
      const link =
        event.target instanceof Element &&
        event.target.closest<HTMLAnchorElement>("a");
      if (!link) return;
      if (link.dataset.consultation) {
        track(EVENTS.bookConsultationClick);
        if (link.dataset.consultation === "schedule")
          track(EVENTS.schedulingClick);
      } else if (link.protocol === "mailto:") track(EVENTS.emailClick);
      else if (link.hostname === "wa.me") track(EVENTS.whatsappClick);
      if (link.dataset.project)
        track(EVENTS.liveClick, { project: link.dataset.project });
    }
    document.addEventListener("click", clicked);
    return () => document.removeEventListener("click", clicked);
  }, []);
  return null;
}
