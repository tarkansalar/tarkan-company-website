import { NextResponse } from "next/server";
import { HOTSEAT_EVENT_ISO, HOTSEAT_LEAD_SOURCE } from "@/lib/constants";

/**
 * Hot Seat registration (/hotseat) -> the same GoHighLevel inbound webhook
 * the Complexity Score quiz uses (GHL_WEBHOOK_URL, see app/api/lead).
 *
 * Same pattern as /api/lead: runs on the server so the webhook URL never
 * reaches the browser. The payload carries source + tag "hotseat-2026-12-16"
 * so these contacts can be told apart from quiz leads inside GHL.
 *
 * /api/lead is deliberately left untouched.
 */

export const runtime = "nodejs";

type Payload = {
  name?: unknown;
  email?: unknown;
  problem?: unknown;
  /** Honeypot - real visitors never see or fill this field. */
  website?: unknown;
};

const str = (v: unknown, max = 200) =>
  typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Bots fill every field. Pretend it worked, forward nothing.
  if (str(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 160);
  const problem = str(body.problem, 600);

  if (!name || !email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Name and a valid email are required" },
      { status: 400 }
    );
  }

  const webhook = process.env.GHL_WEBHOOK_URL;
  if (!webhook) {
    console.warn(
      "[hotseat] GHL_WEBHOOK_URL is not set - registration was received but not forwarded."
    );
    return NextResponse.json(
      { ok: false, forwarded: false, reason: "webhook_not_configured" },
      { status: 501 }
    );
  }

  const [firstName, ...rest] = name.split(" ");
  const payload = {
    firstName,
    lastName: rest.join(" "),
    name,
    email,
    source: HOTSEAT_LEAD_SOURCE,
    tags: [HOTSEAT_LEAD_SOURCE],
    event: "Free Live Hot Seat",
    eventStart: HOTSEAT_EVENT_ISO,
    problem,
    submittedAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      console.error("[hotseat] webhook responded", res.status);
      return NextResponse.json(
        { ok: false, forwarded: false, status: res.status },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, forwarded: true });
  } catch (err) {
    console.error("[hotseat] webhook request failed:", err);
    return NextResponse.json(
      { ok: false, forwarded: false, reason: "request_failed" },
      { status: 502 }
    );
  }
}
