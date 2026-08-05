import React from "react";
import { Breadcrumbs, CTASection } from "@/components/UI";
import { ShieldCheck, Eye, Activity } from "lucide-react";

export const metadata = {
  title: "Clinical Facilities & Equipment | Guruji Surgical Centre Gurgaon",
  description: "Check the surgical infrastructure, operation theaters, and diagnostic equipment at Guruji Surgical Centre in Gurugram."
};

export default function FacilitiesPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Facilities", href: "/facilities/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
        Our Surgical Facilities
      </h1>
      <p className="text-base md:text-lg text-slate-600 font-medium mb-8 leading-relaxed">
        Premium surgical environment designed for minimally invasive urology, laser interventions, and comprehensive diagnostics.
      </p>

      {/* Facilities Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="font-outfit text-lg font-bold text-slate-990 mb-2 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-sky-600" /> Outpatient Diagnostic Wing
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Equipped for complete urological assessments, featuring custom private consulting chambers and designated urodynamics check-up systems.
            </p>
          </div>
          <ul className="text-xs text-slate-550 space-y-1 bg-slate-50 p-3 rounded-lg">
            <li>• Uroflowmetry Testing</li>
            <li>• Outpatient Cystoscopy Setup</li>
            <li>• Scrotal Doppler & Ultrasound Check</li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="font-outfit text-lg font-bold text-slate-990 mb-2 flex items-center gap-2">
              <Eye className="w-5 h-5 text-sky-600" /> Surgical Operation Wing
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Modern operation theater (OT) configured for advanced endoscopic and laser urology treatments, including kidney stone extraction (RIRS, PCNL) and prostate care (HoLEP).
            </p>
          </div>
          <ul className="text-xs text-slate-550 space-y-1 bg-slate-50 p-3 rounded-lg">
            <li>• Flexible Fiber Endoscopes</li>
            <li>• Holmium Laser Energy Modulators</li>
            <li>• Sanitized Surgical Environments</li>
          </ul>
        </div>
      </div>

      <div className="prose max-w-none text-slate-650 text-sm leading-relaxed space-y-4 border-t border-slate-200 pt-8">
        <h3 className="font-outfit text-xl font-bold text-slate-950 flex items-center gap-2">
          <Activity className="w-5 h-5 text-sky-600" /> Safety & Sterilization Protocols
        </h3>
        <p>
          Our minor and major operation theaters strictly conform to sterilization and sanitation standards. Autoclaving, air filtrations, and disinfection routines are logged daily. 
        </p>
        <p>
          Specific machine brand specifications (such as the wattage of the Holmium laser system) are managed internally by our clinical logistics team and will be updated here following verified technical certification audits.
        </p>
      </div>

      <CTASection />
    </article>
  );
}
