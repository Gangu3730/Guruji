import React from "react";
import { Breadcrumbs } from "@/components/UI";
import { ShieldCheck, Info } from "lucide-react";

export const metadata = {
  title: "Insurance & Cashless Urology Treatment | Guruji Surgical Centre Gurgaon",
  description: "Learn about insurance cashless processing, pre-authorization, and urology treatment claims support at Guruji Surgical Centre in Gurugram."
};

export default function InsuranceCashlessPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Insurance & Cashless", href: "/insurance-and-cashless-treatment/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
        Insurance & Cashless Treatment
      </h1>
      <p className="text-base md:text-lg text-slate-600 font-medium mb-8 leading-relaxed">
        Understand how cashless processing, TPA approvals, and urological surgical insurance policies operate.
      </p>

      {/* Policy overview */}
      <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6 md:p-8 mb-10 shadow-sm flex items-start gap-4">
        <Info className="w-6 h-6 text-sky-600 mt-1 flex-shrink-0" />
        <div>
          <h2 className="font-outfit text-lg font-bold text-sky-950 mb-1">
            Pre-Authorization & Verification Process
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            All insurance claims and cashless admissions are subject to verification prior to admission. Pre-authorization processing times vary based on the specific Third Party Administrator (TPA) and insurance provider. Patients are advised to submit policy details at least 48 hours prior to planned elective surgeries.
          </p>
        </div>
      </div>

      <div className="prose max-w-none text-slate-650 text-sm leading-relaxed space-y-6">
        <h3 className="font-outfit text-xl font-bold text-slate-950">Documents Required for Cashless Claims</h3>
        <p>
          To file a pre-authorization request for surgical urology treatment (e.g. laser stone removal or prostate surgery), please provide:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Active health insurance policy copy or e-card.</li>
          <li>Doctor's consult prescription recommending surgical admission.</li>
          <li>Diagnostic reports (e.g. Ultrasound, CT scans showing stone size or prostate dimensions).</li>
          <li>Aadhaar card and PAN card of the patient.</li>
          <li>Completed pre-authorization form (available at our reception desk).</li>
        </ul>

        <h3 className="font-outfit text-xl font-bold text-slate-950">Approved Insurance & TPA Networks</h3>
        <p>
          Guruji Surgical Centre coordinates with major TPAs and corporate health insurers. To confirm if your specific policy covers treatment at our center, please contact our billing help desk directly at +91 92115 34400 before scheduling your admission.
        </p>
      </div>
    </article>
  );
}
