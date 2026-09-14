import { Resend } from "resend";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(request, response) {
  const env = globalThis.process?.env ?? {};

  if (request.method !== "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  if (!env.RESEND_API_KEY) {
    return response.status(500).json({ error: "Email service is not configured" });
  }

  let body;

  try {
    body = typeof request.body === "string" ? JSON.parse(request.body) : request.body || {};
  } catch {
    return response.status(400).json({ error: "Invalid request body" });
  }

  const { fullName, email, message, website } = body;

  // Honeypot field: bots that fill it get a successful-looking response.
  if (website) {
    return response.status(200).json({ ok: true });
  }

  if (typeof fullName !== "string" || fullName.trim().length < 2 || fullName.length > 50) {
    return response.status(400).json({ error: "Full name must contain 2 to 50 characters" });
  }

  if (typeof email !== "string" || !isValidEmail(email)) {
    return response.status(400).json({ error: "Enter a valid email address" });
  }

  if (typeof message !== "string" || message.trim().length < 3 || message.length > 500) {
    return response.status(400).json({ error: "Message must contain 3 to 500 characters" });
  }

  const resend = new Resend(env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL || "Zubayr's Portfolio <onboarding@resend.dev>",
    to: [env.CONTACT_TO_EMAIL || "zubayr.un@gmail.com"],
    replyTo: email.trim(),
    subject: `Portfolio contact from ${fullName.trim()}`,
    text: `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
  });

  if (error) {
    console.error("Resend error:", error);
    return response.status(502).json({ error: "Message could not be sent" });
  }

  return response.status(200).json({ ok: true });
}
