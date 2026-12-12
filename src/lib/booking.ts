export function resolveBookingUrl(value?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const hosts = [
      "calendly.com",
      "www.calendly.com",
      "cal.com",
      "www.cal.com",
    ];
    if (
      url.protocol !== "https:" ||
      !hosts.includes(url.hostname) ||
      url.username ||
      url.password ||
      url.port ||
      !url.pathname.split("/").some(Boolean)
    )
      return null;
    return url.href;
  } catch {
    return null;
  }
}
export const bookingUrl = resolveBookingUrl(
  process.env.NEXT_PUBLIC_BOOKING_URL,
);
