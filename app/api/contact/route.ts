import { z } from "zod";
import { HONEYPOT_FIELD, contactSchema, containsIdNumber } from "@/lib/contact-schema";
import { deliverContact, deliveryMode } from "@/lib/mail";
import { rateLimit } from "@/lib/rate-limit";
import { saveLead } from "@/lib/data/leads";
import { isLaunched } from "@/lib/env";

const MAX_BYTES = 16 * 1024;

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BYTES) return json({ error: "The message is too long." }, 413);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BYTES) return json({ error: "The message is too long." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "We could not read the form. Please try again." }, 400);
  }

  // Honeypot: bots fill hidden fields. Pretend success and do nothing.
  if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD] !== "") {
    return json({ ok: true });
  }

  const ip =
    (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) {
    return json(
      { error: "Too many messages from this connection. Please wait a few minutes, or call or WhatsApp us." },
      429,
      {
        "Retry-After": String(limit.retryAfter),
      },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return json({ error: "Please check the highlighted fields.", errors }, 422);
  }

  const data = parsed.data;
  const freeText = [data.message, data.kind === "employer" ? data.trades : ""].join(" ");
  if (containsIdNumber(freeText)) {
    const field = data.kind === "employer" && containsIdNumber(data.trades) ? "trades" : "message";
    return json(
      {
        error: "Please check the highlighted fields.",
        errors: { [field]: "Please remove CNIC or passport numbers. We never ask for them online." },
      },
      422,
    );
  }

  // On the launched site a lead must never be silently logged only. Review
  // copies (placeholders still in place) may log, so reviewers can test the form.
  if (deliveryMode() === "log" && isLaunched) {
    console.error("[contact] EMAIL_PROVIDER is not configured in production.");
    return json({ error: "Our form is temporarily unavailable. Please call or WhatsApp us instead." }, 503);
  }

  try {
    await saveLead(data); // reserved extension point; no-op today
    const { mode } = await deliverContact(data);
    return json({ ok: true, delivered: mode !== "log" });
  } catch (err) {
    console.error("[contact] delivery failed", err instanceof z.ZodError ? err.issues : err);
    return json({ error: "We could not send your message. Please try again, or call or WhatsApp us." }, 502);
  }
}
