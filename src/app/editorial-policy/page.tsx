import React from "react";
import { Breadcrumbs } from "@/components/UI";

export const metadata = {
  title: "Editorial Policy | Guruji Surgical Centre Gurgaon",
  description: "Learn about the content research, drafting, and sourcing guidelines followed on the Guruji Surgical Centre website."
};

export default function EditorialPolicyPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Editorial Policy", href: "/editorial-policy/" }]} />

      <h1 className="font-outfit text-3xl font-extrabold text-slate-900 mb-6">
        Editorial Policy
      </h1>

      <div className="prose max-w-none text-slate-655 text-sm leading-relaxed space-y-5">
        <p>
          At Guruji Surgical Centre, we are dedicated to providing accurate, patient-friendly, and clinically responsible educational content.
        </p>
        <p>
          <strong>1. Sourcing and Citations:</strong> We do not rely on commercial or marketing materials. All urology pages, procedures, and blogs cite authoritative medical sources, including government health organizations, recognized academic bodies (such as the WHO), and clinical guidelines published by the European Association of Urology (EAU) and American Urological Association (AUA).
        </p>
        <p>
          <strong>2. Clarity and Honesty:</strong> Our editorial guidelines prevent the use of clickbait headlines, fear-based health marketing, or fabricated statistics. We present clinical facts objectively, emphasizing both benefits and potential complications of urological procedures.
        </p>
        <p>
          <strong>3. Continuous Updates:</strong> Our content undergoes annual editorial review to incorporate changes in clinical guidelines, surgical techniques, or patient management procedures.
        </p>
      </div>
    </article>
  );
}
