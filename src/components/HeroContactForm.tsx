"use client";

import React, { useState } from "react";

export default function HeroContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [validationErrors, setValidationErrors] = useState<{ name?: string; phone?: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationErrors({});
    setStatus("submitting");

    // Honeypot check
    if (honeypot) {
      setStatus("success");
      return;
    }

    // Client-side validations
    const errors: { name?: string; phone?: string } = {};
    if (!name.trim()) {
      errors.name = "Full name is required";
    }
    if (!phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(phone.trim())) {
      errors.phone = "Please enter a valid phone number";
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setPhone("");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch (err) {
      setErrorMessage("Network error. Please check your connection.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="lg:col-span-5 w-full bg-white text-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-100 flex flex-col items-center justify-center text-center min-h-[340px] font-sans relative z-10">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 border border-emerald-100">
          <svg className="w-8 h-8 text-emerald-600 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-outfit text-xl font-bold text-slate-900 mb-2">
          Request Submitted!
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
          Your request has been submitted successfully. Our urology consultant will call you back shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-xs text-sky-900 hover:text-sky-700 font-bold underline cursor-pointer"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <div className="lg:col-span-5 bg-white text-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-100 flex flex-col gap-5 relative z-10 font-sans">
      <div>
        <h2 className="font-outfit text-xl font-bold tracking-tight text-slate-900 mb-1">
          Quick Consultation Request
        </h2>
        <p className="text-xs text-slate-500">
          Enter details below. Your request will be instantly dispatched.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans">
        {/* Spam Honeypot (Hidden) */}
        <input
          type="text"
          name="email_address_hp"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          autoComplete="off"
        />

        {/* Name input */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="hero-name" className="text-xs font-bold text-slate-700">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="hero-name"
            type="text"
            placeholder="Dr. / Mr. / Ms. Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white text-slate-950 font-medium"
            disabled={status === "submitting"}
          />
          {validationErrors.name && (
            <span className="text-rose-500 text-[11px] font-semibold">{validationErrors.name}</span>
          )}
        </div>

        {/* Phone input */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="hero-phone" className="text-xs font-bold text-slate-700">
            Phone Number <span className="text-rose-500">*</span>
          </label>
          <input
            id="hero-phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white text-slate-950 font-medium"
            disabled={status === "submitting"}
          />
          {validationErrors.phone && (
            <span className="text-rose-500 text-[11px] font-semibold">{validationErrors.phone}</span>
          )}
        </div>

        {status === "error" && (
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-3 text-rose-700 text-xs font-medium">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-sky-900 hover:bg-sky-850 text-white font-bold py-3.5 rounded-xl transition-all shadow font-sans text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Sending Request...
            </>
          ) : (
            "Send Consultation Request"
          )}
        </button>
      </form>

      <span className="text-[10px] text-slate-400 text-center leading-normal">
        By submitting, you consent to receiving a call back regarding urological diagnostic procedures and pricing.
      </span>
    </div>
  );
}
