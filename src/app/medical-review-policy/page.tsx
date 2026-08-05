import React from "react";
import { Breadcrumbs } from "@/components/UI";

export const metadata = {
  title: "Medical Review Policy | Guruji Surgical Centre Gurgaon",
  description: "Learn about the clinical review and verification standards followed on the Guruji Surgical Centre website."
};

export default function MedicalReviewPolicyPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Medical Review Policy", href: "/medical-review-policy/" }]} />

      <h1 className="font-outfit text-3xl font-extrabold text-slate-900 mb-6">
        Medical Review Policy
      </h1>

      <div className="prose max-w-none text-slate-655 text-sm leading-relaxed space-y-5">
        <p>
          To ensure clinical safety and provide reliable patient information, the Guruji Surgical Centre website implements a structured medical review workflow.
        </p>
        <p>
          <strong>1. Medical Verification:</strong> Content detailing urological diseases, diagnostics (Uroflowmetry, Cystoscopy), or surgeries (RIRS, PCNL, HoLEP) is drafted by qualified health writers and reviewed by registered urologists prior to publication.
        </p>
        <p>
          <strong>2. Clear Attributions:</strong> Published materials note the "Last Reviewed" date and name the medical reviewer when verified. Unverified pages or statements are kept in draft status or carry clear notice labels.
        </p>
        <p>
          <strong>3. Guideline Alignment:</strong> Content is verified to ensure alignment with international standards, such as those set by the AUA and EAU, and conforms to Indian regulatory guidelines for healthcare advertising.
        </p>
      </div>
    </article>
  );
}
