import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

type Body = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  budget?: string;
  message: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, phone, service, budget, message } = body;
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 400 }
    );
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO ?? "ursayed497@gmail.com";

  if (!host || !user || !pass) {
    return NextResponse.json({ ok: true, emailed: false });
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });

  const text = `New portfolio inquiry

Name: ${name}
Email: ${email}
Phone: ${phone ?? "—"}
Service: ${service ?? "—"}
Budget: ${budget ?? "—"}

Message:
${message}
`;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? user,
      to,
      replyTo: email,
      subject: `Portfolio inquiry — ${name}`,
      text,
    });
    return NextResponse.json({ ok: true, emailed: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Email delivery failed" },
      { status: 502 }
    );
  }
}
