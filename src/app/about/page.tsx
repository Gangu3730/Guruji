import React from "react";
import { Breadcrumbs, CTASection } from "@/components/UI";
import { BUSINESS_INFO } from "@/lib/config";
import { ShieldCheck, Calendar, Activity } from "lucide-react";

export const metadata = {
  title: "About Guruji Surgical Centre | Urology Centre in Gurgaon",
  description: "Learn about Guruji Surgical Centre, our patient care philosophy, advanced urology facilities, and medical team in Gurgaon. Call or WhatsApp +91 92115 34400."
};

export default function AboutPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "About", href: "/about/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
        About Guruji Surgical Centre
      </h1>
      <p className="text-base md:text-lg text-slate-600 font-medium mb-8 leading-relaxed">
        Guruji Surgical Centre is a premium urological and surgical clinic located in Sector 7, Gurugram (Gurgaon).
      </p>

      {/* Philosophy Card */}
      <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6 md:p-8 mb-10 shadow-sm">
        <h2 className="font-outfit text-xl font-bold text-sky-950 mb-3 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-sky-600" /> Our Care Philosophy
        </h2>
        <p className="text-sm md:text-base leading-relaxed text-slate-700">
          We believe in evidence-based urology care, adhering to strict medical safety guidelines. Our surgical center does not engage in fear-based marketing, nor do we promise guaranteed outcomes or recovery rates. Every procedure is customized to the patient's specific anatomy and clinical diagnostics.
        </p>
      </div>

      <div className="prose max-w-none text-slate-650 text-sm md:text-base leading-relaxed space-y-6">
        <h3 className="font-outfit text-2xl font-bold text-slate-900">Patient-Centric Infrastructure</h3>
        <p>
          Established in Gurugram, our facility is equipped with dedicated urological consultation rooms, diagnostic suites (including Uroflowmetry), and an advanced minor surgical operation theater. We maintain a high level of sanitization and patient comfort.
        </p>

        <h3 className="font-outfit text-2xl font-bold text-slate-900">Urologists & Medical Team</h3>
        <p>
          Our team consists of registered, board-certified urologists and andrologists. To ensure medical safety and compliance with YMYL guidelines, we list only fully verified doctor profiles with their active registration licenses. Detailed doctor profiles can be verified on our dedicated page.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <div className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm flex items-start gap-3">
            <Activity className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-outfit font-bold text-slate-900 text-sm">24-Hour Emergency Admissions</h4>
              <p className="text-xs text-slate-550 leading-relaxed mt-1">
                We are open 24 hours to assist patients with acute urological complications, severe kidney stone pain, or urinary retention.
              </p>
            </div>
          </div>
          <div className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm flex items-start gap-3">
            <Calendar className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-outfit font-bold text-slate-900 text-sm">Structured Diagnostics</h4>
              <p className="text-xs text-slate-550 leading-relaxed mt-1">
                From ultrasound checks to uroflowmetry and semen analysis, we manage urology tests with complete technical accuracy.
              </p>
            </div>
          </div>
        </div>
      </div>

      <CTASection />
    </article>
  );
}
