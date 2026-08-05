import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

const OTP_CACHE_PATH = path.join(process.cwd(), "data", "otp-cache.json");

const saveOtp = (otp: string) => {
  const dir = path.dirname(OTP_CACHE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const data = {
    otp: otp,
    expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes expiry
  };
  fs.writeFileSync(OTP_CACHE_PATH, JSON.stringify(data), "utf-8");
};

const checkOtp = (userOtp: string): boolean => {
  if (!fs.existsSync(OTP_CACHE_PATH)) return false;
  try {
    const data = JSON.parse(fs.readFileSync(OTP_CACHE_PATH, "utf-8"));
    if (Date.now() > data.expiresAt) {
      return false;
    }
    return data.otp.trim() === userOtp.trim();
  } catch (err) {
    return false;
  }
};

export async function POST(request: Request) {
  try {
    const { password, otp, phase } = await request.json();

    // Verify password first
    const correctPassword = process.env.ADMIN_PASSWORD || "admin123";
    if (password !== correctPassword) {
      return NextResponse.json(
        { error: "Incorrect administrator passcode" },
        { status: 401 }
      );
    }

    // Phase 1: Request OTP Dispatch
    if (phase === "request_otp") {
      // Generate a 6-digit numeric OTP
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      saveOtp(generatedOtp);

      const emailTarget = "raaj.gupta1990@gmail.com";
      const subject = `Guruji Admin Portal 2FA Verification Code`;
      const emailBody = `
        <div style="font-family: sans-serif; padding: 20px; max-width: 500px; border: 1px solid #e2e8f0; rounded-2xl;">
          <h2 style="color: #0c3559; margin-bottom: 10px;">Security Verification Code</h2>
          <p>You are attempting to access the administrator dashboard. Please use the following One-Time Password (OTP) to complete your login:</p>
          <div style="font-size: 32px; font-weight: bold; color: #0284c7; letter-spacing: 4px; padding: 15px 0; text-align: center; background: #f0f9ff; border-radius: 12px; margin: 20px 0;">
            ${generatedOtp}
          </div>
          <p style="font-size: 12px; color: #64748b;">This OTP code is highly confidential and will expire in 5 minutes. If you did not make this request, please change your admin password credentials immediately.</p>
        </div>
      `;

      const hasSmtp = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;
      if (hasSmtp) {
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
          from: `"Guruji Admin Shield" <${process.env.SMTP_USER}>`,
          to: emailTarget,
          subject: subject,
          html: emailBody
        });
      } else {
        // Output code to server terminal console for developer staging verification
        console.log("\n=========================================");
        console.log("GURUJI ADMIN SECURITY SHIELD: 2FA OTP CODE");
        console.log(`To: ${emailTarget}`);
        console.log(`Code: ${generatedOtp}`);
        console.log("=========================================\n");
      }

      return NextResponse.json({ otpSent: true });
    }

    // Phase 2: Verify OTP
    if (phase === "verify_otp") {
      if (!otp) {
        return NextResponse.json(
          { error: "Verification code is required" },
          { status: 400 }
        );
      }

      const isValid = checkOtp(otp);
      if (isValid) {
        // Clear OTP after successful verification
        try {
          fs.unlinkSync(OTP_CACHE_PATH);
        } catch (_) {}
        return NextResponse.json({ authenticated: true });
      } else {
        return NextResponse.json(
          { error: "Invalid or expired verification code" },
          { status: 400 }
        );
      }
    }

    return NextResponse.json({ error: "Invalid phase requested" }, { status: 400 });
  } catch (err: any) {
    console.error("Error in auth route handler:", err);
    return NextResponse.json(
      { error: "Internal server error during authentication" },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";
