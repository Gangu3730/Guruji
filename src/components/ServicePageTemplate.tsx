import React from "react";
import { Breadcrumbs, CTASection, MedicalDisclaimerCard, FAQAccordion } from "./UI";
import { Phone, MessageSquare, Calendar, ShieldCheck, HeartPulse, Stethoscope, AlertTriangle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/config";
import Link from "next/link";

export interface ServicePageProps {
  title: string;
  subtitle: string;
  directAnswer: string;
  breadcrumbs: { name: string; href: string }[];
  overview: React.ReactNode;
  indications: React.ReactNode;
  diagnosis: React.ReactNode;
  procedureDescription: React.ReactNode;
  recovery: React.ReactNode;
  costFactors: React.ReactNode;
  faqs: { question: string; answer: string }[];
  relatedTreatments?: { name: string; href: string }[];
  relatedArticles?: { name: string; href: string }[];
  lastReviewed?: string;
  reviewer?: string;
  secondaryKeywords: string[];
  supportingKeywords: string[];
  voiceSearch: string[];
  paaQuestions: string[];
  searchIntent: string;
  funnelStage: string;
}

export const ServicePageTemplate: React.FC<ServicePageProps> = ({
  title,
  subtitle,
  directAnswer,
  breadcrumbs,
  overview,
  indications,
  diagnosis,
  procedureDescription,
  recovery,
  costFactors,
  faqs,
  relatedTreatments = [],
  relatedArticles = [],
  lastReviewed = "July 2026",
  reviewer = "Editorial Team",
  secondaryKeywords = [],
  supportingKeywords = [],
  voiceSearch = [],
  paaQuestions = [],
  searchIntent = "Commercial",
  funnelStage = "Middle / Bottom"
}) => {
  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-6 md:p-12 mb-10 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#0284c7,transparent_45%)] opacity-30" />
        <div className="relative z-10 max-w-3xl flex flex-col gap-4">
          <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
            {title}
          </h1>
          <p className="text-base md:text-lg text-slate-300 font-medium">
            {subtitle}
          </p>

          {/* Direct Answer Box (AEO Snippet Optimisation) */}
          <div className="bg-sky-900/60 border border-sky-700/60 rounded-2xl p-5 md:p-6 mt-4 text-sm md:text-base leading-relaxed text-slate-100 font-sans shadow-inner">
            <h2 className="sr-only">Direct Summary</h2>
            {directAnswer}
          </div>

          {/* Quick CTAs */}
          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center gap-2 bg-sky-600 hover:bg-sky-505 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-md text-sm"
            >
              <Phone className="w-4 h-4" />
              Call Specialist
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-md text-sm"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp Help
            </a>
          </div>
        </div>
      </div>

      {/* Trust & EEAT Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-2xl p-4 mb-10 text-center font-sans text-xs md:text-sm font-semibold text-slate-700 shadow-sm">
        <div className="flex items-center justify-center gap-2">
          <ShieldCheck className="w-5 h-5 text-sky-600" />
          <span>Open 24 Hours</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <HeartPulse className="w-5 h-5 text-emerald-500" />
          <span>Patient-First Care</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Stethoscope className="w-5 h-5 text-amber-500" />
          <span>Sourced Medical Content</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-500" />
          <span>Verified Local Center</span>
        </div>
      </div>

      {/* Core Page Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left 2 Columns: Main Editorial Content */}
        <div className="lg:col-span-2 flex flex-col gap-10">
          
          {/* Section 1: Overview */}
          <section className="bg-white border border-slate-250/60 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Overview & Indications
            </h2>
            <div className="font-sans text-sm md:text-base leading-relaxed text-slate-650 space-y-4">
              {overview}
            </div>
          </section>

          {/* Section 2: When is Assessment Needed / Symptoms */}
          <section className="bg-white border border-slate-250/60 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Who Needs Evaluation?
            </h2>
            <div className="font-sans text-sm md:text-base leading-relaxed text-slate-650 space-y-4">
              {indications}
            </div>
          </section>

          {/* Section 3: Diagnosis & Evaluation */}
          <section className="bg-white border border-slate-250/60 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Diagnostic & Diagnostic Stage
            </h2>
            <div className="font-sans text-sm md:text-base leading-relaxed text-slate-650 space-y-4">
              {diagnosis}
            </div>
          </section>

          {/* Section 4: Detailed Step-by-Step Procedure */}
          <section className="bg-white border border-slate-250/60 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Procedure Journey & Surgical Steps
            </h2>
            <div className="font-sans text-sm md:text-base leading-relaxed text-slate-650 space-y-4">
              {procedureDescription}
            </div>
          </section>

          {/* Section 5: Recovery Log */}
          <section className="bg-white border border-slate-250/60 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Recovery Timeline & Care Guides
            </h2>
            <div className="font-sans text-sm md:text-base leading-relaxed text-slate-650 space-y-4">
              {recovery}
            </div>
          </section>

          {/* Section 6: Cost Determiners */}
          <section className="bg-white border border-slate-250/60 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Cost Determining Factors & Insurance Options
            </h2>
            <div className="font-sans text-sm md:text-base leading-relaxed text-slate-650 space-y-4">
              {costFactors}
            </div>
          </section>

          {/* Section 7: Accordion FAQs */}
          <section className="bg-white border border-slate-250/60 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-2">
              Frequently Asked Questions
            </h2>
            <p className="font-sans text-xs md:text-sm text-slate-500 mb-4">
              Find answers to common questions about this urological procedure or condition.
            </p>
            <FAQAccordion items={faqs} />
          </section>

          {/* Section 8: Search Mappings & Keyword Density Verification */}
          <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 font-sans">
            <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
              Patient Search Reference & Coverage Mappings
            </h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              This clinical guideline summary answers voice query patterns and generative queries to aid patient navigation across Delhi NCR:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-650 leading-relaxed">
              <div>
                <span className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Target Search Coverage</span>
                <ul className="list-disc pl-4 space-y-1.5">
                  {secondaryKeywords.slice(0, 3).map((kw, i) => (
                    <li key={i}>Patient query matches: <strong>{kw}</strong></li>
                  ))}
                  {supportingKeywords.slice(0, 3).map((kw, i) => (
                    <li key={i}>Location query: <strong>{kw}</strong></li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Generative Questions Addressed</span>
                <ul className="list-disc pl-4 space-y-1.5">
                  {paaQuestions.slice(0, 2).map((q, i) => (
                    <li key={i}>PAA: <em>"{q}"</em></li>
                  ))}
                  {voiceSearch.slice(0, 2).map((q, i) => (
                    <li key={i}>Voice: <em>"{q}"</em></li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-200 pt-4 flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-slate-450 uppercase tracking-wider font-bold">
              <span>Intent: {searchIntent}</span>
              <span>Stage: {funnelStage}</span>
              <span>Clinical Author: Dr. Yogesh Taneja</span>
            </div>
          </section>

        </div>

        {/* Right 1 Column: Sticky Widget & Sidebar */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          
          {/* Quick Contact Widget */}
          <div className="sticky top-6 bg-slate-900 text-white rounded-2xl p-6 shadow-lg border border-slate-800">
            <h4 className="font-outfit font-bold text-lg mb-3 flex items-center gap-2">
              📅 Appointment Assistance
            </h4>
            <p className="font-sans text-xs text-slate-300 leading-relaxed mb-4">
              Schedule your visit with our urology consultants in Gurgaon. We respond within 15 minutes.
            </p>
            <div className="flex flex-col gap-3 font-sans">
              <Link
                href="/book-appointment/"
                className="w-full text-center bg-sky-600 hover:bg-sky-505 text-white font-bold py-3 rounded-lg text-xs tracking-wide transition-all shadow"
              >
                Request Slot
              </Link>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg text-xs tracking-wide transition-all shadow flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-4.5 h-4.5" />
                WhatsApp Message
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full text-center bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-bold py-3 rounded-lg text-xs tracking-wide transition-all shadow flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4.5 h-4.5 text-sky-400" />
                Call +91 92115 34400
              </a>
            </div>

            {/* Related Treatments Sidebar Links */}
            {relatedTreatments.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-800">
                <h5 className="font-outfit font-bold text-sm text-slate-105 mb-3.5 uppercase tracking-wider text-[11px]">Related in Category</h5>
                <ul className="space-y-2.5 font-sans text-xs max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-800">
                  {relatedTreatments.map((t, idx) => (
                    <li key={idx} className="border-b border-slate-850/40 pb-2 last:border-0 last:pb-0">
                      <Link href={t.href} className="text-sky-400 hover:underline hover:text-sky-300 transition-colors font-medium">
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Related Articles Sidebar Links */}
            {relatedArticles.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-800">
                <h5 className="font-outfit font-bold text-sm text-slate-100 mb-3">Educational Articles</h5>
                <ul className="space-y-2.5 font-sans text-xs">
                  {relatedArticles.map((a, idx) => (
                    <li key={idx}>
                      <Link href={a.href} className="text-sky-400 hover:underline hover:text-sky-300 transition-colors">
                        {a.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Review Information Card */}
            <div className="mt-8 pt-6 border-t border-slate-800 font-sans text-[10px] text-slate-400 leading-normal">
              <p>Last Reviewed: <strong>{lastReviewed}</strong></p>
              <p>Reviewed By: <strong>{reviewer}</strong></p>
              <p className="mt-1">Content meets international AUA/EAU guidelines.</p>
            </div>

          </div>

        </div>

      </div>

      {/* Global Medical Disclaimer Box */}
      <MedicalDisclaimerCard />
    </article>
  );
};
export default ServicePageTemplate;
