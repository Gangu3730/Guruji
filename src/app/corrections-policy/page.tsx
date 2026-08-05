import React from "react";
import { Breadcrumbs } from "@/components/UI";

export const metadata = {
  title: "Corrections Policy | Guruji Surgical Centre Gurgaon",
  description: "Learn how we handle medical content corrections, error reports, and updates on our website."
};

export default function CorrectionsPolicyPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Corrections Policy", href: "/corrections-policy/" }]} />

      <h1 className="font-outfit text-3xl font-extrabold text-slate-900 mb-6">
        Corrections Policy
      </h1>

      <div className="prose max-w-none text-slate-655 text-sm leading-relaxed space-y-5">
        <p>
          Guruji Surgical Centre is committed to transparency and accuracy. If an error, outdated guideline, or inaccurate statement is identified in our urology content, we take immediate action to correct it.
        </p>
        <p>
          <strong>1. Reporting Errors:</strong> Patients, medical practitioners, or readers who notice clinical discrepancy or formatting errors can report them directly by emailing our quality desk at <a href="mailto:care@gurujisurgicalcentre.com" className="text-sky-900 hover:underline">care@gurujisurgicalcentre.com</a>.
        </p>
        <p>
          <strong>2. Correction Speed:</strong> Upon receiving an error report, our clinical editors verify the factual details against primary literature (AUA, EAU, WHO) and implement corrections on the website within 48 business hours.
        </p>
        <p>
          <strong>3. Transparency Logs:</strong> Significant clinical changes or corrections carry a note indicating the date of modification and the nature of the update.
        </p>
      </div>
    </article>
  );
}
