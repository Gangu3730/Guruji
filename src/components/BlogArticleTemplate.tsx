import React from "react";
import { Breadcrumbs, MedicalDisclaimerCard, ArticleReferenceList, FAQAccordion } from "./UI";
import { Clock, Calendar, ShieldCheck, HeartPulse, Stethoscope, ChevronRight } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/config";

interface Reference {
  citation: string;
  url?: string;
}

export interface BlogArticleProps {
  title: string;
  category: { name: string; href: string };
  breadcrumbs: { name: string; href: string }[];
  publishDate?: string;
  modifiedDate?: string;
  author?: string;
  reviewer?: string;
  keyTakeaways: string[];
  directAnswer: string;
  tableOfContents: { label: string; id: string }[];
  contentHtml: React.ReactNode;
  faqs: { question: string; answer: string }[];
  references: Reference[];
  serviceCtaLink: string;
  serviceCtaLabel: string;
}

export const BlogArticleTemplate: React.FC<BlogArticleProps> = ({
  title,
  category,
  breadcrumbs,
  publishDate = "July 2026",
  modifiedDate = "July 2026",
  author = "Editorial Team",
  reviewer = "Clinical Director (TBD_VERIFY)",
  keyTakeaways,
  directAnswer,
  tableOfContents,
  contentHtml,
  faqs,
  references,
  serviceCtaLink,
  serviceCtaLabel
}) => {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero Category Badge */}
      <Link
        href={category.href}
        className="inline-block bg-sky-100 hover:bg-sky-200 text-sky-900 font-sans font-semibold text-xs px-3 py-1 rounded-full mb-4 tracking-wide uppercase transition-colors"
      >
        {category.name}
      </Link>

      {/* Article Heading */}
      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-slate-900 mb-4">
        {title}
      </h1>

      {/* Metadata strip */}
      <div className="flex flex-wrap gap-4 items-center text-xs text-slate-500 font-sans border-b border-slate-200 pb-5 mb-8">
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          Published: {publishDate}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          Last Updated: {modifiedDate}
        </span>
        <span>By: <strong>{author}</strong></span>
        <span>Reviewed By: <strong className="text-slate-655">{reviewer}</strong></span>
      </div>

      {/* Direct Answer & Key Takeaways Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Direct Answer Box (AEO Optimization) */}
        <div className="md:col-span-2 bg-sky-50 border border-sky-200/60 rounded-2xl p-5 md:p-6 shadow-sm">
          <h2 className="font-outfit font-bold text-sky-950 text-base mb-2">Direct Answer Summary</h2>
          <p className="font-sans text-sm md:text-base leading-relaxed text-slate-700">
            {directAnswer}
          </p>
        </div>

        {/* Key Takeaways Sidebar */}
        <div className="md:col-span-1 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <h3 className="font-outfit font-bold text-slate-900 text-sm mb-3">Key Takeaways</h3>
          <ul className="space-y-2 text-xs text-slate-600 leading-normal">
            {keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex gap-2.5">
                <ChevronRight className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Table of Contents */}
      {tableOfContents.length > 0 && (
        <div className="bg-slate-100/60 border border-slate-200 rounded-xl p-5 mb-8 font-sans">
          <h4 className="font-outfit font-bold text-slate-800 text-sm mb-3">On This Page</h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-sky-900/80 font-medium">
            {tableOfContents.map((toc) => (
              <li key={toc.id}>
                <a href={`#${toc.id}`} className="hover:underline hover:text-sky-950">
                  {toc.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Main Editorial Content Body */}
      <div className="prose max-w-none font-sans text-slate-650 text-sm md:text-base leading-relaxed space-y-6">
        {contentHtml}
      </div>

      {/* Service CTA Banner */}
      <div className="bg-sky-950 text-white rounded-2xl p-6 md:p-8 mt-12 mb-10 shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:justify-between md:items-center gap-6">
          <div>
            <h4 className="font-outfit font-bold text-lg md:text-xl text-white mb-1.5">
              Consult with a Specialist
            </h4>
            <p className="font-sans text-xs text-slate-350 max-w-md leading-relaxed">
              We offer advanced minimally invasive diagnostics and treatments for all conditions reviewed here.
            </p>
          </div>
          <Link
            href={serviceCtaLink}
            className="inline-block text-center bg-sky-600 hover:bg-sky-505 text-white font-bold text-xs tracking-wide px-5 py-3 rounded-lg transition-all shadow"
          >
            {serviceCtaLabel}
          </Link>
        </div>
      </div>

      {/* Article FAQs */}
      {faqs.length > 0 && (
        <div className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
          <h4 className="font-outfit font-bold text-slate-900 text-xl border-b border-slate-100 pb-3 mb-4">
            People Also Ask (FAQs)
          </h4>
          <FAQAccordion items={faqs} />
        </div>
      )}

      {/* Authoritative References list */}
      {references.length > 0 && <ArticleReferenceList references={references} />}

      {/* Medical Disclaimer Card */}
      <MedicalDisclaimerCard />
    </article>
  );
};
export default BlogArticleTemplate;
