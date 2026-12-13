import { internshipTracks } from "../careers-config";

export function careerIntake() {
  const reviewed = process.env.CAREERS_PROGRAM_REVIEWED === "true";
  const requested = new Set(
    (process.env.CAREERS_OPEN_TRACKS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
  const openIds = internshipTracks
    .filter((t) => reviewed && requested.has(t.id))
    .map((t) => t.id);
  return { openIds };
}
