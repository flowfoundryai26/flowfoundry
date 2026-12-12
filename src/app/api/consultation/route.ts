import { getTransporter } from "@/lib/mail";
import { SITE } from "@/lib/site";
import { checkRateLimit, hashIp } from "@/lib/careers/rate-limit";
import { validateEnquiry, formatEnquiry } from "@/lib/enquiry";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return new Response(null, { status: 415 });
  if (Number(request.headers.get("content-length")) > 32768)
    return new Response(null, { status: 413 });
  const input = await request.json().catch(() => null);
  if (input?.website)
    return Response.json(
      { error: "Unable to accept this enquiry." },
      { status: 400 },
    );
  const { values: enquiry, errors } = validateEnquiry(input);
  if (Object.keys(errors).length)
    return Response.json(
      { error: "Please review the highlighted fields.", errors },
      { status: 400 },
    );

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const mail = getTransporter();
  if (!mail)
    return Response.json(
      {
        error:
          "Email delivery is unavailable. Continue with WhatsApp or your email app below.",
      },
      { status: 503 },
    );
  const limit = checkRateLimit(hashIp("consultation:" + ip));
  if (!limit.allowed)
    return Response.json(
      { error: "Please try again later or contact us directly." },
      { status: 429 },
    );
  try {
    const sent = await mail.sendMail({
      from: process.env.SMTP_USER,
      to: SITE.email,
      replyTo: enquiry.email,
      subject: "Website consultation enquiry",
      text: formatEnquiry(enquiry),
    });
    if (!sent.accepted.length) throw new Error("Mail not accepted");
    return Response.json({ accepted: true });
  } catch {
    return Response.json(
      {
        error:
          "We could not confirm email delivery. Your details are still here. Use WhatsApp or email below.",
      },
      { status: 502 },
    );
  }
}
