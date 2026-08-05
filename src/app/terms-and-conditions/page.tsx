import React from "react";
import { Breadcrumbs } from "@/components/UI";

export const metadata = {
  title: "Terms and Conditions | Guruji Surgical Centre Gurgaon",
  description: "Read the terms and conditions for utilizing the Guruji Surgical Centre website."
};

export default function TermsConditionsPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Terms & Conditions", href: "/terms-and-conditions/" }]} />

      <h1 className="font-outfit text-3xl font-extrabold text-slate-900 mb-6">
        Terms and Conditions
      </h1>

      <div className="prose max-w-none text-slate-655 text-sm leading-relaxed space-y-5">
        <p>
          Welcome to the Guruji Surgical Centre website (https://gurujisurgicalcentre.com/). By accessing this site, you agree to comply with the following terms:
        </p>
        <p>
          <strong>1. Information Limitations:</strong> All educational content on this site is provided for general information. It does not establish a doctor-patient relationship. Consultation must be scheduled with a registered practitioner before choosing urological procedures.
        </p>
        <p>
          <strong>2. Copyright:</strong> Content, logos, layout structures, and graphics are the intellectual property of Guruji Surgical Centre. Copying or modifying them for commercial use is strictly prohibited.
        </p>
        <p>
          <strong>3. External Links:</strong> Links to external medical guidelines or government health organizations are provided for reference only. We do not assume responsibility for content published on third-party sites.
        </p>
      </div>
    </article>
  );
}
