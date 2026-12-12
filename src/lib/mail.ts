import nodemailer from "nodemailer";

export function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "465", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
    secure: port === 465, // true for 465, false for 587
    auth: {
      user,
      pass,
    },
  });
}
