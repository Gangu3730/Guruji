"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/config";
import { Phone, MessageSquare, Calendar, ChevronRight, ChevronDown, Check } from "lucide-react";

// 1. Premium Breadcrumb Component
interface BreadcrumbItem {
  name: string;
  href: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const schemaList = items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: `${BUSINESS_INFO.domain}${item.href}`
  }));

  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": schemaList
  };

  return (
    <nav aria-label="Breadcrumb" className="font-sans text-xs md:text-sm text-slate-500 py-3 flex flex-wrap items-center gap-1.5 bg-slate-100/50 px-4 rounded-xl mb-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />
      <Link href="/" className="hover:text-sky-900 transition-colors font-medium">
        Home
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.href}>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            {isLast ? (
              <span className="text-slate-800 font-semibold truncate" aria-current="page">
                {item.name}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-sky-900 transition-colors font-medium">
                {item.name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

// 2. Reusable CTA Section Component
interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  title = "Ready to Consult with our Urology Specialists?",
  subtitle = "Guruji Surgical Centre is open 24 hours for consultations, procedures, and urological emergencies."
}) => {
  return (
    <div className="bg-sky-950 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl my-12">
      <div className="absolute inset-0 bg-radial-gradient from-sky-900/40 via-transparent to-transparent opacity-50" />
      <div className="relative z-10 max-w-3xl flex flex-col gap-5">
        <h3 className="font-outfit text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
          {title}
        </h3>
        <p className="font-sans text-slate-350 text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
        <div className="flex flex-wrap gap-4 mt-4">
          <Link
            href="/book-appointment/"
            className="flex items-center gap-2 bg-sky-600 hover:bg-sky-505 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md font-sans focus:ring-2 focus:ring-sky-400"
          >
            <Calendar className="w-5 h-5" />
            Book Consult Slot
          </Link>
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md font-sans focus:ring-2 focus:ring-emerald-400"
          >
            <MessageSquare className="w-5 h-5" />
            WhatsApp Now
          </a>
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-750 text-slate-100 font-bold px-6 py-3.5 rounded-xl transition-all shadow-md border border-slate-700 font-sans focus:ring-2 focus:ring-slate-500"
          >
            <Phone className="w-5 h-5" />
            Call +91 92115 34400
          </a>
        </div>
      </div>
    </div>
  );
};

// 3. Reusable Medical Disclaimer Card
export const MedicalDisclaimerCard: React.FC = () => {
  return (
    <div className="bg-amber-50/50 border border-amber-200/80 rounded-2xl p-5 md:p-6 my-10 font-sans text-xs md:text-sm leading-relaxed text-amber-900/85">
      <h5 className="font-outfit font-bold text-amber-900 mb-1.5 flex items-center gap-2">
        ⚠️ Medical Disclaimer & Professional Assessment
      </h5>
      <p>
        The medical content displayed here serves as patient education and must not be used to self-diagnose, self-treat, or substitute professional clinical opinions. Urology conditions, stone sizes, and recovery timelines vary based on individual physiological factors. Consult a certified urology surgeon for tailored diagnostic assessments and formal treatment path selections.
      </p>
    </div>
  );
};

// 4. Reusable Article Reference Component
interface Reference {
  citation: string;
  url?: string;
}

export const ArticleReferenceList: React.FC<{ references: Reference[] }> = ({ references }) => {
  return (
    <div className="border-t border-slate-200 pt-8 mt-12 font-sans text-xs text-slate-500">
      <h4 className="font-outfit font-bold text-slate-800 text-sm mb-3">Clinical References & Literature</h4>
      <ol className="list-decimal pl-5 space-y-2">
        {references.map((ref, idx) => (
          <li key={idx} className="leading-relaxed">
            {ref.url ? (
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-sky-800 font-medium"
              >
                {ref.citation}
              </a>
            ) : (
              <span>{ref.citation}</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

// 5. Accessible Accordion Component (FAQs)
interface AccordionItem {
  question: string;
  answer: string;
}

export const FAQAccordion: React.FC<{ items: AccordionItem[] }> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <div className="w-full flex flex-col gap-3 my-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm transition-all"
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full flex justify-between items-center px-5 py-4 font-outfit text-sm md:text-base font-semibold text-slate-900 text-left hover:bg-slate-50 transition-colors focus:outline-none"
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-400 transition-transform flex-shrink-0 ml-4 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 font-sans text-xs md:text-sm leading-relaxed text-slate-600 border-t border-slate-100">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
