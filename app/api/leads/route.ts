import { NextResponse } from "next/server";

// Forwards enroll-form leads to the Google Sheets webhook.
// The enroll dialog proceeds to payment whatever this returns, so a failure
// here never blocks checkout. Status codes are still honest so failures show
// up in logs and monitoring. Lead details are never written to logs.

const PHONE = /^\d{10}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { name, phone, email } = (body ?? {}) as Record<string, unknown>;
  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 120 ||
    typeof phone !== "string" ||
    !PHONE.test(phone) ||
    typeof email !== "string" ||
    !EMAIL.test(email) ||
    email.length > 200
  ) {
    return NextResponse.json({ error: "Name, a 10-digit phone and a valid email are required." }, { status: 400 });
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("[leads] GOOGLE_SHEETS_WEBHOOK_URL is not set; lead was not recorded.");
    return NextResponse.json({ error: "Lead storage is not configured." }, { status: 503 });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        phone,
        email: email.trim(),
        timestamp: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error(`[leads] Sheets webhook responded ${response.status} ${response.statusText}`);
      return NextResponse.json({ error: "Could not record lead." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[leads] Sheets webhook request failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Could not record lead." }, { status: 502 });
  }
}
