"use client";

import React, { useState } from "react";
import { z } from "zod";
import { BUSINESS_INFO } from "@/lib/config";

// Zod validation schema
const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^\+?[0-9\s-]{10,15}$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").or(z.literal("")),
  preferredDate: z.string().min(1, "Preferred date is required"),
  preferredTime: z.string().min(1, "Preferred time is required"),
  concern: z.string().min(1, "Please select your urology concern or treatment"),
  patientType: z.enum(["new", "existing"]),
  message: z.string().max(500, "Message cannot exceed 500 characters").optional(),
  consent: z.boolean().refine((val) => val === true, "You must consent to receive appointment communications"),
  honeypot: z.string().max(0, "Spam detected") // Honeypot must remain empty
});

type FormFields = z.infer<typeof formSchema>;

export const AppointmentForm: React.FC = () => {
  const [fields, setFields] = useState<FormFields>({
    fullName: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: "",
    concern: "",
    patientType: "new",
    message: "",
    consent: false,
    honeypot: ""
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFields((prev) => ({ ...prev, [name]: val }));
    
    // Trigger "Appointment Start" conversion event on first keypress
    if (name === "fullName" && value.length === 1) {
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "appointment_start", {
          event_category: "Engagement",
          event_label: "Form Started"
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setStatus("submitting");

    // Zod Validation
    const result = formSchema.safeParse(fields);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormFields, string>> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof FormFields] = err.message;
        }
      });
      setErrors(fieldErrors);
      setStatus("idle");
      return;
    }

    // Submit request to live API endpoint
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.fullName,
          phone: fields.phone,
          email: fields.email,
          preferredDate: fields.preferredDate,
          preferredTime: fields.preferredTime,
          concern: fields.concern,
          patientType: fields.patientType,
          message: fields.message,
          honeypot: fields.honeypot
        })
      });

      if (res.ok) {
        // Trigger "Appointment Submitted" conversion event
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("event", "appointment_submitted", {
            event_category: "Conversion",
            event_label: "Form Success"
          });
        }

        setStatus("success");
        setFields({
          fullName: "",
          phone: "",
          email: "",
          preferredDate: "",
          preferredTime: "",
          concern: "",
          patientType: "new",
          message: "",
          consent: false,
          honeypot: ""
        });
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-6 md:p-8">
      {status === "success" ? (
        <div className="text-center py-8" role="alert">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-outfit text-2xl font-bold text-slate-900 mb-2">Request Submitted Successfully</h3>
          <p className="font-sans text-slate-600 mb-6 max-w-sm mx-auto">
            Our medical staff will call you within 15 minutes to confirm your urology consultation slot.
          </p>
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors font-sans shadow-md"
          >
            Immediate Confirm via WhatsApp
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Honeypot anti-spam check (hidden from users) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="honeypot">Leave this field blank</label>
            <input
              type="text"
              id="honeypot"
              name="honeypot"
              value={fields.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700 mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={fields.fullName}
                onChange={handleChange}
                required
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-sans focus:outline-none focus:ring-2 ${
                  errors.fullName ? "border-red-400 focus:ring-red-200" : "border-slate-350 focus:ring-sky-200 focus:border-sky-500"
                }`}
                placeholder="John Doe"
              />
              {errors.fullName && <p className="text-xs text-red-500 mt-1 font-sans">{errors.fullName}</p>}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={fields.phone}
                onChange={handleChange}
                required
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-sans focus:outline-none focus:ring-2 ${
                  errors.phone ? "border-red-400 focus:ring-red-200" : "border-slate-350 focus:ring-sky-200 focus:border-sky-500"
                }`}
                placeholder="e.g. 9211534400"
              />
              {errors.phone && <p className="text-xs text-red-500 mt-1 font-sans">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Email (Optional) */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1">
                Email Address <span className="text-slate-400 text-xs">(Optional)</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={fields.email}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-sans focus:outline-none focus:ring-2 ${
                  errors.email ? "border-red-400 focus:ring-red-200" : "border-slate-350 focus:ring-sky-200 focus:border-sky-500"
                }`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-xs text-red-500 mt-1 font-sans">{errors.email}</p>}
            </div>

            {/* Treatment / Concern */}
            <div>
              <label htmlFor="concern" className="block text-sm font-semibold text-slate-700 mb-1">
                Urology Treatment / Concern <span className="text-red-500">*</span>
              </label>
              <select
                id="concern"
                name="concern"
                value={fields.concern}
                onChange={handleChange}
                required
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-sans focus:outline-none focus:ring-2 ${
                  errors.concern ? "border-red-400 focus:ring-red-200" : "border-slate-350 focus:ring-sky-200 focus:border-sky-500"
                }`}
              >
                <option value="">Select Treatment</option>
                <option value="kidney_stones">Kidney Stone Care</option>
                <option value="prostate_enlargement">Prostate enlarged (BPH)</option>
                <option value="male_infertility">Male Infertility / Varicocele</option>
                <option value="erectile_dysfunction">Erectile Dysfunction</option>
                <option value="uti">UTI or Urinary Issues</option>
                <option value="diagnostics">Urological Tests</option>
                <option value="other">Other Consultation</option>
              </select>
              {errors.concern && <p className="text-xs text-red-500 mt-1 font-sans">{errors.concern}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Preferred Date */}
            <div>
              <label htmlFor="preferredDate" className="block text-sm font-semibold text-slate-700 mb-1">
                Preferred Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="preferredDate"
                name="preferredDate"
                value={fields.preferredDate}
                onChange={handleChange}
                required
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-sans focus:outline-none focus:ring-2 ${
                  errors.preferredDate ? "border-red-400 focus:ring-red-200" : "border-slate-350 focus:ring-sky-200 focus:border-sky-500"
                }`}
              />
              {errors.preferredDate && <p className="text-xs text-red-500 mt-1 font-sans">{errors.preferredDate}</p>}
            </div>

            {/* Preferred Time */}
            <div>
              <label htmlFor="preferredTime" className="block text-sm font-semibold text-slate-700 mb-1">
                Preferred Time <span className="text-red-500">*</span>
              </label>
              <select
                id="preferredTime"
                name="preferredTime"
                value={fields.preferredTime}
                onChange={handleChange}
                required
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-sans focus:outline-none focus:ring-2 ${
                  errors.preferredTime ? "border-red-400 focus:ring-red-200" : "border-slate-350 focus:ring-sky-200 focus:border-sky-500"
                }`}
              >
                <option value="">Select Time Slot</option>
                <option value="morning">Morning (09:00 AM - 12:00 PM)</option>
                <option value="afternoon">Afternoon (12:00 PM - 04:00 PM)</option>
                <option value="evening">Evening (04:00 PM - 08:00 PM)</option>
                <option value="night">Night/Emergency (08:00 PM - 09:00 AM)</option>
              </select>
              {errors.preferredTime && <p className="text-xs text-red-500 mt-1 font-sans">{errors.preferredTime}</p>}
            </div>
          </div>

          {/* Patient Type */}
          <div>
            <span className="block text-sm font-semibold text-slate-700 mb-2">Patient Status</span>
            <div className="flex gap-6 font-sans">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="patientType"
                  value="new"
                  checked={fields.patientType === "new"}
                  onChange={handleChange}
                  className="w-4 h-4 text-sky-600 border-slate-300 focus:ring-sky-500"
                />
                <span className="ml-2 text-sm text-slate-700">New Patient</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="patientType"
                  value="existing"
                  checked={fields.patientType === "existing"}
                  onChange={handleChange}
                  className="w-4 h-4 text-sky-600 border-slate-300 focus:ring-sky-500"
                />
                <span className="ml-2 text-sm text-slate-700">Existing Patient</span>
              </label>
            </div>
          </div>

          {/* Message (Optional) */}
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1">
              Add Message / Concern Summary <span className="text-slate-400 text-xs">(Optional)</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={fields.message}
              onChange={handleChange}
              rows={3}
              className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-sans focus:outline-none focus:ring-2 ${
                errors.message ? "border-red-400 focus:ring-red-200" : "border-slate-350 focus:ring-sky-200 focus:border-sky-500"
              }`}
              placeholder="Provide a brief description of symptoms (please do not share sensitive or private files)."
            />
            {errors.message && <p className="text-xs text-red-500 mt-1 font-sans">{errors.message}</p>}
          </div>

          {/* Consent Checkbox */}
          <div>
            <label className="inline-flex items-start">
              <input
                type="checkbox"
                name="consent"
                checked={fields.consent}
                onChange={handleChange}
                required
                className="w-4.5 h-4.5 mt-0.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span className="ml-3 text-xs text-slate-655 font-sans leading-relaxed">
                I hereby consent to receive call and message notifications from Guruji Surgical Centre at my provided mobile number. I understand this form is for appointment scheduling and does not constitute formal medical diagnosis or advice.
              </span>
            </label>
            {errors.consent && <p className="text-xs text-red-500 mt-1 font-sans">{errors.consent}</p>}
          </div>

          {status === "error" && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm font-sans" role="alert">
              An error occurred during submission. Please call us directly at {BUSINESS_INFO.phone} for immediate booking.
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full bg-sky-900 hover:bg-sky-850 text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-md font-sans focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {status === "submitting" ? "Requesting Slot..." : "Request Appointment Slot"}
          </button>
        </form>
      )}
    </div>
  );
};
export default AppointmentForm;
