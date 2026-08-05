import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { db } from "@/lib/db";

// In-memory IP rate limit cache
const ipCache = new Map<string, number[]>();
const LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 4; // Max 4 form submissions per minute per IP

function sanitizeString(str: string): string {
  if (!str) return "";
  return str.replace(/<[^>]*>/g, "").trim(); // Strip HTML tags to prevent XSS injection
}

export async function POST(request: Request) {
  try {
    // 1. IP Rate Limiting (Anti-flood / Anti-hacking)
    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const now = Date.now();
    
    if (!ipCache.has(ip)) {
      ipCache.set(ip, []);
    }
    
    const timestamps = ipCache.get(ip)!;
    // Keep only timestamps within current window
    const recentTimestamps = timestamps.filter(t => now - t < LIMIT_WINDOW);
    
    if (recentTimestamps.length >= MAX_REQUESTS) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a moment and try again." },
        { status: 429 }
      );
    }
    
    recentTimestamps.push(now);
    ipCache.set(ip, recentTimestamps);

    // 2. Parse payload request
    const { 
      name, phone, email, preferredDate, preferredTime, concern, patientType, message, honeypot 
    } = await request.json();

    // 3. Honeypot Bot Trap: Reject bot spam silently with a success mock response
    if (honeypot && honeypot.length > 0) {
      console.warn("[Anti-Spam] Bot detected filling honeypot form field.");
      return NextResponse.json({ success: true, note: "Honeypot trap triggered" });
    }

    // 4. Input Sanitization
    const cleanName = sanitizeString(name);
    const cleanPhone = sanitizeString(phone);
    const cleanEmail = sanitizeString(email);
    const cleanDate = sanitizeString(preferredDate);
    const cleanTime = sanitizeString(preferredTime);
    const cleanConcern = sanitizeString(concern);
    const cleanPatientType = sanitizeString(patientType);
    const cleanMessage = sanitizeString(message);

    // 5. Secure Input Validation
    if (!cleanName || !cleanPhone) {
      return NextResponse.json(
        { error: "Name and phone number are required fields" },
        { status: 400 }
      );
    }

    const phoneRegex = /^\+?[0-9\s-]{10,15}$/;
    if (!phoneRegex.test(cleanPhone)) {
      return NextResponse.json(
        { error: "Please enter a valid patient phone number" },
        { status: 400 }
      );
    }

    // 6. Save Lead Record to Database / Google Sheets
    const leadRecord = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail || "Not Provided",
      preferredDate: cleanDate || "Not Provided",
      preferredTime: cleanTime || "Not Provided",
      concern: cleanConcern || "Not Provided",
      patientType: cleanPatientType || "New Patient",
      message: cleanMessage || "None",
      date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      status: "Pending"
    };

    await db.saveLead(leadRecord);

    const emailTarget = "raaj.gupta1990@gmail.com";
    const subject = `New Appointment Enquiry - ${cleanName}`;
    const emailBody = `
      <div style="font-family: sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 16px; max-width: 600px;">
        <h2 style="color: #0c3559; border-bottom: 2px solid #0284c7; padding-bottom: 8px;">Urology Appointment Captured</h2>
        <table style="width: 100%; text-align: left; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <th style="padding: 6px 0; color: #475569;">Patient Name:</th>
            <td style="font-weight: bold; color: #0f172a;">${cleanName}</td>
          </tr>
          <tr>
            <th style="padding: 6px 0; color: #475569;">Phone Number:</th>
            <td style="font-weight: bold; color: #0284c7;"><a href="tel:${cleanPhone}">${cleanPhone}</a></td>
          </tr>
          <tr>
            <th style="padding: 6px 0; color: #475569;">Email Address:</th>
            <td>${cleanEmail || "Not Provided"}</td>
          </tr>
          <tr>
            <th style="padding: 6px 0; color: #475569;">Preferred Date:</th>
            <td style="font-weight: 500;">${cleanDate || "Not Provided"}</td>
          </tr>
          <tr>
            <th style="padding: 6px 0; color: #475569;">Preferred Time:</th>
            <td>${cleanTime || "Not Provided"}</td>
          </tr>
          <tr>
            <th style="padding: 6px 0; color: #475569;">Concern / Case:</th>
            <td style="color: #0284c7; font-weight: 500;">${cleanConcern || "Not Provided"}</td>
          </tr>
          <tr>
            <th style="padding: 6px 0; color: #475569;">Patient Type:</th>
            <td>${cleanPatientType === "new" ? "New Patient" : "Existing Patient"}</td>
          </tr>
          <tr>
            <th style="padding: 6px 0; color: #475569; vertical-align: top;">Patient Note:</th>
            <td style="background: #f8fafc; padding: 10px; border-radius: 8px; font-style: italic;">"${cleanMessage || "None"}"</td>
          </tr>
          <tr>
            <th style="padding: 6px 0; color: #475569;">Captured Date:</th>
            <td style="font-size: 12px; color: #64748b;">${leadRecord.date} IST</td>
          </tr>
        </table>
        <p style="margin-top: 20px; font-size: 13px; color: #64748b; border-t: 1px solid #e2e8f0; padding-top: 10px;">
          This lead was securely generated from the Guruji Surgical website and registered in your Google Sheets database.
        </p>
      </div>
    `;

    // 7. Check if SMTP is configured
    const hasSmtpConfig = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;

    if (hasSmtpConfig) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_PORT === "465",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });

      await transporter.sendMail({
        from: `"Guruji Surgical Leads" <${process.env.SMTP_USER}>`,
        to: emailTarget,
        subject: subject,
        html: emailBody
      });

      console.log(`[SMTP] Appointment lead email successfully sent to ${emailTarget} for patient: ${cleanName}`);
    } else {
      // Fallback: Log email details cleanly to stdout for staging environment
      console.log("\n=========================================");
      console.log("CLINICAL APPOINTMENT LEAD DISPATCH (STAGING)");
      console.log(`To: ${emailTarget}`);
      console.log(`Subject: ${subject}`);
      console.log("Body Parameters:");
      console.log(`- Patient Name: ${cleanName}`);
      console.log(`- Patient Phone: ${cleanPhone}`);
      console.log(`- Preferred Date/Time: ${cleanDate} / ${cleanTime}`);
      console.log(`- Urology Case: ${cleanConcern}`);
      console.log(`- Message: ${cleanMessage}`);
      console.log("-----------------------------------------");
      console.log("Tip: Set environment variables (SMTP_HOST, SMTP_USER, SMTP_PASS) to enable live SMTP mailing.");
      console.log("=========================================\n");
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error in lead contact handler API route:", error);
    return NextResponse.json(
      { error: "Internal Server Error in dispatching email request" },
      { status: 500 }
    );
  }
}
export const dynamic = "force-dynamic";
