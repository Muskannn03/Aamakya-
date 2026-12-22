import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { promises as fs } from "fs";
import path from "path";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  businessName: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(25),
  service: z.string().trim().min(2, "Please select a service"),
  budget: z.string().trim().min(2, "Please select a budget range"),
  description: z
    .string()
    .trim()
    .min(10, "Please provide a brief project description (min 10 characters)")
    .max(3000),
  website: z.string().optional().default(""), // Honeypot
});

async function storeEnquiry(record: Record<string, unknown>) {
  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "enquiries.json");

  await fs.mkdir(dataDir, { recursive: true });

  let existing: unknown[] = [];
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    existing = JSON.parse(raw);
    if (!Array.isArray(existing)) existing = [];
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
}

async function sendEnquiryEmail(data: z.infer<typeof enquirySchema>) {
  const companyEmail =
    process.env.COMPANY_EMAIL || "aamakyatechnologies@gmail.com";
  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Aamakya Website <onboarding@resend.dev>";

  if (!resendApiKey) {
    console.info(
      "[Enquiry API] RESEND_API_KEY not configured; enquiry stored locally without email dispatch."
    );
    return;
  }

  const resend = new Resend(resendApiKey);

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [companyEmail],
    replyTo: data.email,
    subject: `New Project Enquiry: ${data.service} — ${data.fullName}`,
    text: [
      `New enquiry received from Aamakya Technologies website:`,
      ``,
      `Full Name: ${data.fullName}`,
      `Business Name: ${data.businessName || "N/A"}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service Required: ${data.service}`,
      `Project Budget: ${data.budget}`,
      ``,
      `Project Description:`,
      data.description,
    ].join("\n"),
  });

  if (error) {
    throw new Error(error.message || "Failed to send email via Resend");
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Invalid form submission.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    // Honeypot spam check
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json(
        { message: "Thank you! Your enquiry has been received." },
        { status: 200 }
      );
    }

    const record = {
      id: crypto.randomUUID(),
      fullName: parsed.data.fullName,
      businessName: parsed.data.businessName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      service: parsed.data.service,
      budget: parsed.data.budget,
      description: parsed.data.description,
      submittedAt: new Date().toISOString(),
    };

    try {
      await storeEnquiry(record);
    } catch (storageError) {
      console.warn(
        "[Enquiry API] Local file storage skipped (read-only environment):",
        storageError
      );
    }

    await sendEnquiryEmail(parsed.data);

    return NextResponse.json(
      {
        message:
          "Thank you! Your enquiry has been received. Our team will get back to you shortly.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Enquiry API Error]:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Unable to process your enquiry right now. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
