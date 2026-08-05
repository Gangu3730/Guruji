import React from "react";
import { Breadcrumbs } from "@/components/UI";

export const metadata = {
  title: "Accessibility Statement | Guruji Surgical Centre Gurgaon",
  description: "Read our accessibility statement detailing our compliance with WCAG 2.2 AA standards."
};

export default function AccessibilityPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Accessibility", href: "/accessibility/" }]} />

      <h1 className="font-outfit text-3xl font-extrabold text-slate-900 mb-6">
        Accessibility Statement
      </h1>

      <div className="prose max-w-none text-slate-655 text-sm leading-relaxed space-y-5">
        <p>
          Guruji Surgical Centre is committed to providing a digital environment accessible to all users, including individuals with visual or motor impairments.
        </p>
        <p>
          <strong>1. Standards Compliance:</strong> We aim to meet Web Content Accessibility Guidelines (WCAG) 2.2 AA standards in all frontend components.
        </p>
        <p>
          <strong>2. Implemented Features:</strong> 
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Keyboard Navigation support with visible focus state rings.</li>
          <li>"Skip to Main Content" link available at top of page load.</li>
          <li>Proper heading structure (single H1 per page, sequential H2-H4).</li>
          <li>Lightweight semantic markup with clear ARIA labels for mobile drawers.</li>
          <li>Contrast ratios exceeding minimum WCAG AA requirements (minimum 4.5:1).</li>
          <li>Image alt tags describing diagnostic structures or clinics.</li>
        </ul>
        <p>
          <strong>3. Continuous Auditing:</strong> We conduct regular accessibility audits using Lighthouse and keyboard testing to correct issues.
        </p>
      </div>
    </article>
  );
}
