import { internshipTracks } from "../careers-config";
import { isD1Configured } from "./cloudflare-d1";
import { isR2Configured } from "./cloudflare-r2";

export function careerIntake() {
  const reviewed = process.env.CAREERS_PROGRAM_REVIEWED === "true";
  const requested = new Set(
    (process.env.CAREERS_OPEN_TRACKS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
  const configured = isD1Configured() && isR2Configured();
  const openIds = internshipTracks
    .filter((t) => reviewed && configured && requested.has(t.id))
    .map((t) => t.id);
  const message =
    reviewed && requested.size && !configured
      ? "Applications are unavailable while private application storage is being configured."
      : "Applications are closed. Tracks open after review of the terms, supervision arrangements and compliance requirements.";
  return { openIds, message };
}
