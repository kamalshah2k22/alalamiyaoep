import "server-only";
import type { ContactPayload } from "@/lib/contact-schema";

/**
 * Email delivery for contact forms, chosen by EMAIL_PROVIDER:
 *   "resend" - Resend HTTP API (RESEND_API_KEY, EMAIL_FROM on a verified domain)
 *   "smtp"   - any SMTP server via nodemailer (SMTP_* variables)
 *   unset    - not configured: the payload is logged on the server only
 */

export type DeliveryMode = "resend" | "smtp" | "log";

export function deliveryMode(): DeliveryMode {
  const p = process.env.EMAIL_PROVIDER?.trim().toLowerCase();
  if (p === "resend" && process.env.RESEND_API_KEY) return "resend";
  if (p === "smtp" && process.env.SMTP_HOST) return "smtp";
  return "log";
}

const LABELS: Record<string, string> = {
  company: "Company",
  contactName: "Contact person",
  name: "Name",
  email: "Email",
  phone: "Phone",
  country: "Country",
  trades: "Trades and headcount",
  timeline: "Start timeline",
  trade: "Trade",
  experience: "Experience",
  message: "Message",
};

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function render(payload: ContactPayload) {
  const rows = Object.entries(payload).filter(([k, v]) => k !== "kind" && v);
  const subject =
    payload.kind === "employer"
      ? `Manpower request: ${payload.company} (${payload.country})`
      : `Job seeker interest: ${payload.name}, ${payload.trade} (${payload.country})`;
  const text = rows.map(([k, v]) => `${LABELS[k] ?? k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">${escapeHtml(subject)}</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><th style="text-align:left;padding:6px 12px 6px 0;vertical-align:top">${escapeHtml(LABELS[k] ?? k)}</th><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(String(v))}</td></tr>`,
    )
    .join("")}</table><p style="font-family:sans-serif;color:#555">Sent from the website contact form.</p>`;
  const replyTo = payload.email || undefined;
  return { subject, text, html, replyTo };
}

export async function deliverContact(payload: ContactPayload): Promise<{ mode: DeliveryMode }> {
  const mode = deliveryMode();
  const to = process.env.CONTACT_RECIPIENT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const from = process.env.EMAIL_FROM;
  const msg = render(payload);

  if (mode === "log") {
    console.info("[contact] Email provider not configured. Submission logged only:\n" + msg.text);
    return { mode };
  }
  if (!to || !from) throw new Error("CONTACT_RECIPIENT_EMAIL and EMAIL_FROM must be set to send email.");

  if (mode === "resend") {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: msg.subject,
        text: msg.text,
        html: msg.html,
        reply_to: msg.replyTo,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 200)}`);
    return { mode };
  }

  const nodemailer = await import("nodemailer");
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
  });
  await transport.sendMail({ from, to, subject: msg.subject, text: msg.text, html: msg.html, replyTo: msg.replyTo });
  return { mode };
}
