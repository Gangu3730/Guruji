import React from "react";
import { Breadcrumbs, FAQAccordion } from "@/components/UI";

export const metadata = {
  title: "Urology Frequently Asked Questions | Guruji Surgical Centre Gurgaon",
  description: "Get answers to common urological queries, including kidney stone treatments (RIRS), prostate enlarged care, semen analysis and cost."
};

export default function FAQPage() {
  const faqs = [
    {
      question: "What is RIRS surgery for kidney stones?",
      answer: "RIRS (Retrograde Intrarenal Surgery) is a minimally invasive endoscopic procedure where a flexible ureteroscope is passed through the urethra into the kidney. A Holmium laser is then used to break the kidney stone into dust without any external cuts."
    },
    {
      question: "What is HoLEP surgery for BPH?",
      answer: "HoLEP (Holmium Laser Enucleation of the Prostate) is a modern laser procedure that removes the entire obstructive portion of an enlarged prostate gland. It offers faster recovery and lower recurrence compared to traditional TURP surgery."
    },
    {
      question: "Is semen analysis done at your Gurgaon center?",
      answer: "Yes, we conduct complete semen analysis tests under WHO guidelines to evaluate sperm count, motility, and morphology for male infertility investigations."
    },
    {
      question: "How long does kidney stone surgery recovery take?",
      answer: "For RIRS and URSL procedures, most patients are discharged within 24 hours and can resume light daily activities within 2 to 3 days. A temporary double-J (DJ) stent is placed and removed after 1-2 weeks."
    },
    {
      question: "What are the common symptoms of prostate enlargement?",
      answer: "Common symptoms include weak urine stream, frequent urination at night (nocturia), urgency, hesitancy, and a feeling of incomplete bladder emptying."
    },
    {
      question: "What is the difference between an andrologist and a urologist?",
      answer: "A urologist treats conditions of the male and female urinary tracts and the male reproductive system. An andrologist is a subspecialist urologist who focuses specifically on male reproductive health, male infertility, and sexual dysfunctions."
    }
  ];

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "FAQs", href: "/frequently-asked-questions/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
        Urology Frequently Asked Questions
      </h1>
      <p className="text-base md:text-lg text-slate-600 font-medium mb-8 leading-relaxed">
        Common educational questions about urological symptoms, laser procedures, and diagnostic steps.
      </p>

      <FAQAccordion items={faqs} />
    </article>
  );
}
