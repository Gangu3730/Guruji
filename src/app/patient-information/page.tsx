import React from "react";
import { Breadcrumbs, CTASection } from "@/components/UI";
import { Info, CheckSquare, Calendar, ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Patient Information | Guruji Surgical Centre Gurgaon",
  description: "Information for patients visiting Guruji Surgical Centre in Gurugram, including consultation checklist, admissions, and FAQs."
};

export default function PatientInformationPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Patient Information", href: "/patient-information/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
        Patient Information & Guides
      </h1>
      <p className="text-base md:text-lg text-slate-600 font-medium mb-8 leading-relaxed">
        Everything you need to know about urological checkups, surgical registrations, and cashless guidelines.
      </p>

      {/* Checklist */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 mb-10 shadow-sm">
        <h2 className="font-outfit text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <CheckSquare className="w-5 h-5 text-sky-600" /> Consultation Checklist
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          To ensure a thorough diagnostic evaluation during your visit, please bring the following documents:
        </p>
        <ul className="text-sm text-slate-700 space-y-2.5 pl-5 list-disc leading-relaxed">
          <li>Previous medical prescriptions, diagnostic summaries, or discharge letters.</li>
          <li>Recent lab test results (such as Semen Analysis, Kidney Function, PSA values, or Urine culture).</li>
          <li>Imaging films and reports (including Ultrasound, CT KUB, or X-ray).</li>
          <li>Government photo identification card (Aadhaar, Passport, or Voter ID).</li>
          <li>Insurance policy documents if you are requesting cashless claim preprocessing.</li>
        </ul>
      </div>

      {/* Appointment scheduling policy */}
      <div className="prose max-w-none text-slate-650 text-sm leading-relaxed space-y-6">
        <h3 className="font-outfit text-xl font-bold text-slate-950 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-sky-600" /> Appointment Registrations
        </h3>
        <p>
          Outpatient consultation slots are available for booking online or via telephone. Registrations can be requested on our central booking page. Walk-in slots are subject to practitioner availability.
        </p>

        <h3 className="font-outfit text-xl font-bold text-slate-950 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-sky-600" /> Emergency Admissions
        </h3>
        <p>
          Guruji Surgical Centre maintains 24-hour emergency support for urological crises (e.g., severe acute flank pain, high fever accompanied by urinary burning, hematuria, or complete inability to pass urine). For urgent admissions, please report to the reception desk immediately.
        </p>
      </div>

      <CTASection />
    </article>
  );
}
