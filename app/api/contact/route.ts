import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site-config";

type ContactPayload = {
  name: string;
  phone: string;
  areaOfLaw: string;
  description: string;
};

function isValidPayload(body: unknown): body is ContactPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    b.name.trim().length > 0 &&
    typeof b.phone === "string" &&
    b.phone.trim().length > 0 &&
    typeof b.areaOfLaw === "string" &&
    b.areaOfLaw.trim().length > 0 &&
    typeof b.description === "string" &&
    b.description.trim().length > 0
  );
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  const { name, phone, areaOfLaw, description } = body;

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_TO_EMAIL || siteConfig.email;

  if (!smtpUser || !smtpPass) {
    console.log("[contact] SMTP not configured — enquiry received:", {
      name,
      phone,
      areaOfLaw,
      description,
    });
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: `"${siteConfig.firmName} Website" <${smtpUser}>`,
      to: recipient,
      replyTo: undefined,
      subject: `New Enquiry — ${areaOfLaw} — ${name}`,
      text: `New enquiry received via the ${siteConfig.firmName} website\n\nName: ${name}\nPhone: ${phone}\nArea of Law: ${areaOfLaw}\n\nDescription:\n${description}`,
      html: `
        <div style="font-family: Georgia, serif; color: #16171a;">
          <h2 style="color:#0c1a2c;">New Enquiry — ${siteConfig.firmName}</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Area of Law:</strong> ${areaOfLaw}</p>
          <p><strong>Description:</strong></p>
          <p>${description.replace(/\n/g, "<br/>")}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return NextResponse.json(
      { error: "Failed to send your enquiry. Please call or WhatsApp us directly." },
      { status: 500 }
    );
  }
}
