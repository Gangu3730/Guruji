import React from "react";
import { Breadcrumbs } from "@/components/UI";

export const metadata = {
  title: "Medical Disclaimer | Guruji Surgical Centre Gurgaon",
  description: "General educational medical disclaimer for Guruji Surgical Centre website. Professional urological consultations recommended."
};

export default function MedicalDisclaimerPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Medical Disclaimer", href: "/medical-disclaimer/" }]} />

      <h1 className="font-outfit text-3xl font-extrabold text-slate-900 mb-6">
        Medical Disclaimer
      </h1>

      <div className="prose max-w-none text-slate-650 text-sm leading-relaxed space-y-5">
        <p>
          <strong>1. Educational Information Only:</strong> The medical information and clinical details provided on the Guruji Surgical Centre website are intended solely for general patient education and awareness. This content is not a substitute for professional medical advice, clinical diagnosis, or specialized urological treatment.
        </p>
        <p>
          <strong>2. Seek Professional Opinion:</strong> Never disregard professional medical advice, delay seeking medical support, or alter your active treatments because of information you have read on this website. Always consult a registered urologist or qualified healthcare professional regarding any clinical concerns.
        </p>
        <p>
          <strong>3. No Warranties or Guarantees:</strong> Guruji Surgical Centre does not warrant or guarantee that any educational details regarding stone sizes, prostate sizes, or recovery timelines apply to your specific physical condition. Individual patient outcomes vary.
        </p>
        <p>
          <strong>4. Emergency Care:</strong> If you believe you are experiencing a urological emergency (such as severe acute flank pain, high fever accompanied by chills and painful urination, or acute urinary retention), please visit the nearest hospital emergency room or contact our 24-hour reception immediately.
        </p>
      </div>
    </article>
  );
}
