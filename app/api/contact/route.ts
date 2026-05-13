import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, 2000);
}

export async function POST(request: NextRequest) {
  // Validate Content-Type
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Invalid content type" },
      { status: 415 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;

  // Sanitize and validate inputs
  const payload: ContactPayload = {
    name: sanitize(raw.name),
    email: sanitize(raw.email),
    subject: sanitize(raw.subject),
    message: sanitize(raw.message),
  };

  if (!payload.name || !payload.email || !payload.subject || !payload.message) {
    return NextResponse.json(
      { error: "All fields are required" },
      { status: 400 }
    );
  }

  if (!isValidEmail(payload.email)) {
    return NextResponse.json(
      { error: "Invalid email address" },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return NextResponse.json(
      { error: "Email service not configured" },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "max@maxdellthibodeau.dev",
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #3b82f6; border-bottom: 1px solid #1e3a5f; padding-bottom: 12px;">
            New Contact Form Submission
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-size: 13px; width: 80px;">Name</td>
              <td style="padding: 8px 0; color: #f8fafc;">${payload.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-size: 13px;">Email</td>
              <td style="padding: 8px 0; color: #f8fafc;">
                <a href="mailto:${payload.email}" style="color: #3b82f6;">${payload.email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-size: 13px;">Subject</td>
              <td style="padding: 8px 0; color: #f8fafc;">${payload.subject}</td>
            </tr>
          </table>
          <div style="background: #0d1530; border: 1px solid #1e3a5f; border-radius: 8px; padding: 16px; margin-top: 8px;">
            <p style="color: #94a3b8; font-size: 13px; margin: 0 0 8px;">Message</p>
            <p style="color: #f8fafc; white-space: pre-wrap; margin: 0;">${payload.message}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Failed to send email:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}

// Reject non-POST methods
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
