import { NextResponse } from "next/server";

interface Body {
  name?: string;
  email?: string;
  message?: string;
  honeypot?: string;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (body.honeypot) {
    return NextResponse.json({ ok: true });
  }
  if (name.length < 2 || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Validation failed" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.info("[contact] no Resend key configured, accepting silently", { name, email });
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "Tourly <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `New trip enquiry from ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
      }),
    });
    if (!res.ok) {
      const detail = await res.text();
      console.error("[contact] resend failed", res.status, detail);
      return NextResponse.json({ error: "Email send failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] network error", err);
    return NextResponse.json({ error: "Network error" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
