import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_SECURE,
  SMTP_USER,
  SMTP_PASS,
  EMAIL_FROM,
  EMAIL_TO,
} = process.env;

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    // accept JSON or form-encoded
    let name = "";
    let email = "";
    let message = "";
    let hp = ""; // honeypot

    if (isJson) {
      const body = await req.json();
      name = (body.name || "").toString().trim();
      email = (body.email || "").toString().trim();
      message = (body.message || "").toString().trim();
      hp = (body.company || "").toString().trim();
    } else {
      const form = await req.formData();
      name = String(form.get("name") || "").trim();
      email = String(form.get("email") || "").trim();
      message = String(form.get("message") || "").trim();
      hp = String(form.get("company") || "").trim();
    }

    // honeypot: if filled, silently succeed
    if (hp) return NextResponse.json({ ok: true });

    if (!name || !isEmail(email) || !message) {
      return NextResponse.json(
        { ok: false, error: "Invalid form data." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 465),
      secure: String(SMTP_SECURE) === "true", // true for 465
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const subject = `Summetra — New contact from ${name}`;
    const text = `From: ${name} <${email}>\n\n${message}`;
    const html = `
      <div style="font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">
        <h2 style="margin:0 0 8px 0">New message from Summetra site</h2>
        <p style="margin:0 0 8px 0"><strong>Name:</strong> ${name}</p>
        <p style="margin:0 0 8px 0"><strong>Email:</strong> ${email}</p>
        <hr style="border:none;border-top:1px solid #eee;margin:12px 0" />
        <pre style="white-space:pre-wrap;font:inherit">${message}</pre>
      </div>
    `;

    await transporter.sendMail({
      from: EMAIL_FROM,
      to: EMAIL_TO,
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("contact route error:", err);
    return NextResponse.json({ ok: false, error: "Mail send failed." }, { status: 500 });
  }
}
