import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

// Sliding-window in-memory IP rate limiter (5 submissions per 15 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function sanitizeLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

function sanitizeMessage(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many inquiries submitted recently. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Spam prevention: honeypot check
    if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
      return NextResponse.json(
        { message: "Thank you. Your inquiry has been received." },
        { status: 200 }
      );
    }

    // Spam prevention: minimum human completion time (1.5 seconds)
    if (
      typeof body.loadedAt === "number" &&
      typeof body.submittedAt === "number" &&
      body.submittedAt - body.loadedAt < 1500
    ) {
      return NextResponse.json(
        { error: "Please take a moment to review your inquiry before submitting." },
        { status: 400 }
      );
    }

    const fullName = sanitizeLine(body.fullName, 120);
    const companyName = sanitizeLine(body.companyName, 160);
    const businessEmail = sanitizeLine(body.businessEmail, 160);
    const companyWebsite = sanitizeLine(body.companyWebsite, 240);
    const country = sanitizeLine(body.country, 100);
    const inquiryType = sanitizeLine(body.inquiryType, 100);
    const message = sanitizeMessage(body.message, 4000);
    const acknowledgment = Boolean(body.acknowledgment);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!businessEmail || !EMAIL_REGEX.test(businessEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid business email address." },
        { status: 400 }
      );
    }

    if (!country || country.length < 2) {
      return NextResponse.json(
        { error: "Please specify your country." },
        { status: 400 }
      );
    }

    if (!siteConfig.contact.inquiryTypes.includes(inquiryType)) {
      return NextResponse.json(
        { error: "Please select a valid inquiry category." },
        { status: 400 }
      );
    }

    if (!message || message.length < 15) {
      return NextResponse.json(
        { error: "Please provide a brief overview of your inquiry (at least 15 characters)." },
        { status: 400 }
      );
    }

    if (!acknowledgment) {
      return NextResponse.json(
        { error: "You must confirm the legal acknowledgment before submitting this form." },
        { status: 400 }
      );
    }

    // Exclusively deliver to attorney-confirmed recipient email
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || siteConfig.contact.email;
    const subject = `[Website Inquiry] ${inquiryType} — ${fullName}`;
    const textBody = [
      `New Website Inquiry — ${siteConfig.brand.legalEntity}`,
      `--------------------------------------------------`,
      `Full Name: ${fullName}`,
      `Company Name: ${companyName || "Not provided"}`,
      `Business Email: ${businessEmail}`,
      `Company Website: ${companyWebsite || "Not provided"}`,
      `Country: ${country}`,
      `Type of Inquiry: ${inquiryType}`,
      `Legal Acknowledgment Confirmed: Yes`,
      `--------------------------------------------------`,
      `Message:`,
      message,
    ].join("\n");

    // Option 1: SMTP delivery via Nodemailer
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"${siteConfig.brand.name}" <${process.env.SMTP_USER}>`,
        to: recipient,
        replyTo: businessEmail,
        subject,
        text: textBody,
      });
    } else if (process.env.RESEND_API_KEY) {
      // Option 2: Resend API delivery
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || `${siteConfig.brand.name} <onboarding@resend.dev>`,
          to: [recipient],
          reply_to: businessEmail,
          subject,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { error: "Unable to deliver your inquiry at this moment. Please contact counsel directly by email." },
          { status: 502 }
        );
      }
    } else {
      // Preview environment without SMTP/Resend configured yet
      console.info("[Preview Mode] Inquiry validated for delivery to:", recipient, {
        fullName,
        companyName,
        inquiryType,
        country,
      });
    }

    return NextResponse.json(
      {
        message:
          "Your inquiry has been submitted. Please note that submitting this form does not establish an attorney-client relationship.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please verify your entries and try again." },
      { status: 400 }
    );
  }
}
