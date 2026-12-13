import { randomUUID } from "node:crypto";
import { careerIntake } from "@/lib/careers/intake";
import { internshipTracks } from "@/lib/careers-config";
import { limitedBody } from "@/lib/request-body";
import {
  candidateInput,
  hasPdfStructure,
  maxResumeBytes,
} from "@/lib/careers/application";
import {
  findRecentApplicationInD1,
  saveApplicationToD1,
} from "@/lib/careers/cloudflare-d1";
import {
  uploadResumeToR2,
  deleteResumeFromR2,
} from "@/lib/careers/cloudflare-r2";
import {
  sendApplicantConfirmation,
  sendRecruiterNotification,
} from "@/lib/careers/email";
import { checkRateLimit, hashIp } from "@/lib/careers/rate-limit";
import type { ApplicationRecord } from "@/lib/careers/types";

function failure(
  status: number,
  message: string,
  errors?: Record<string, string>,
) {
  return Response.json({ success: false, message, errors }, { status });
}

export async function POST(request: Request) {
  const intake = careerIntake();
  if (!intake.openIds.length) return failure(503, intake.message);
  const type = request.headers.get("content-type") ?? "";
  if (!type.startsWith("multipart/form-data"))
    return failure(415, "Send the form with a PDF résumé.");
  const ipHash = hashIp(
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown",
  );
  if (!checkRateLimit(ipHash).allowed)
    return failure(429, "Too many submissions. Please try again later.");
  try {
    const bytes = await limitedBody(request, maxResumeBytes + 65536);
    if (!bytes)
      return failure(
        413,
        "The upload is too large. Choose a PDF of up to 3 MB.",
      );
    const data = await new Response(bytes, {
      headers: { "Content-Type": type },
    })
      .formData()
      .catch(() => null);
    if (!data || data.get("website_hp"))
      return failure(400, "Unable to accept this submission.");
    const {
      values: v,
      errors,
      trackId,
      resume,
    } = candidateInput(data, intake.openIds);
    if (Object.keys(errors).length || !(resume instanceof File))
      return failure(422, "Please review the application fields.", errors);
    const buffer = Buffer.from(await resume.arrayBuffer());
    if (!hasPdfStructure(buffer))
      return failure(422, "Please upload a valid PDF résumé.", {
        resume: "The document could not be recognized as a PDF.",
      });
    const email = v.email.toLowerCase();
    const duplicate = () =>
      failure(
        409,
        "A recent application already exists for this email and track.",
      );
    if (await findRecentApplicationInD1(email, trackId)) return duplicate();
    const id = "FFA-" + randomUUID();
    const file = await uploadResumeToR2(buffer, id + ".pdf", resume.name);
    if (!file)
      return failure(
        503,
        "Private résumé storage is unavailable. Please try again later.",
      );
    const now = new Date().toISOString();
    const record: ApplicationRecord = {
      id,
      fullName: v.fullName,
      email,
      phone: v.phone,
      city: v.city,
      country: v.country,
      state: "",
      college: v.college,
      degree: v.degree,
      currentYear: "",
      graduationYear: v.graduationYear,
      trackId,
      trackTitle: internshipTracks.find((t) => t.id === trackId)!.title,
      technicalSkills: v.technicalSkills,
      githubUrl: v.githubUrl,
      linkedinUrl: v.linkedinUrl,
      portfolioUrl: v.portfolioUrl,
      resume: file,
      preferredStartDate: v.preferredStartDate,
      weeklyAvailability: v.weeklyAvailability,
      canCommitThreeMonths: true,
      motivationStatement: v.motivationStatement,
      projectExperience: v.projectExperience,
      unpaidAcknowledgement: true,
      noEmploymentGuaranteeAcknowledgement: true,
      privacyConsent: true,
      status: "New",
      createdAt: now,
      updatedAt: now,
      ipHash,
    };
    let inserted: boolean;
    try {
      inserted = await saveApplicationToD1(record);
    } catch (error) {
      // A lost response can follow a committed insert. Only remove a verified orphan.
      const saved = await findRecentApplicationInD1(email, trackId);
      if (saved?.id !== id) {
        await deleteResumeFromR2(file.storageFilename);
        throw error;
      }
      inserted = true;
    }
    if (!inserted) {
      await deleteResumeFromR2(file.storageFilename);
      return duplicate();
    }
    await Promise.allSettled([
      sendApplicantConfirmation(record),
      sendRecruiterNotification(record, buffer),
    ]);
    return Response.json(
      {
        success: true,
        applicationId: id,
        message: "Your internship application has been received.",
      },
      { status: 201 },
    );
  } catch {
    return failure(
      503,
      "Private application storage is unavailable. Please try again later.",
    );
  }
}
