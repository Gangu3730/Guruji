import React from "react";
import { Breadcrumbs } from "@/components/UI";
import AppointmentForm from "@/components/AppointmentForm";
import { Award, BookOpen } from "lucide-react";

export const metadata = {
  title: "Urology Second Opinion Gurgaon | Guruji Surgical Centre",
  description: "Request a urology second opinion in Gurgaon. Bring your diagnosis, CT scans, or laboratory results for expert verification."
};

export default function SecondOpinionPage() {
  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Second Opinion", href: "/second-opinion/" }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-4">
        {/* Left Column: Form */}
        <div className="lg:col-span-7">
          <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
            Urology Second Opinion
          </h1>
          <p className="text-sm md:text-base text-slate-655 mb-8 leading-relaxed">
            Request an expert review of your urological diagnosis or surgical recommendation (e.g. kidney stone surgery, laser prostate enucleation). Submit your scans and reports below.
          </p>

          <AppointmentForm />
        </div>

        {/* Right Column: Info details */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:mt-24">
          <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6 shadow-sm">
            <h2 className="font-outfit text-lg font-bold text-sky-950 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-sky-600" /> Clinical Review Standards
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Our second opinion urology consults are strictly diagnostic. We review your previous diagnostics (such as ultrasound, MRI, uroflowmetry, or biopsies) and provide evidence-based recommendations aligned with international AUA/EAU guidelines.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-outfit text-base font-bold text-slate-950 mb-2 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sky-600" /> What to Provide
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              To provide a comprehensive urological second opinion, our practitioners require all active treatment prescriptions, blood test summaries, urine cultures, and recent radiology reports (CT scans, MRIs, or ultrasounds).
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
