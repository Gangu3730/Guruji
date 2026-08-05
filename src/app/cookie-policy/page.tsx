import React from "react";
import { Breadcrumbs } from "@/components/UI";

export const metadata = {
  title: "Cookie Policy | Guruji Surgical Centre Gurgaon",
  description: "Read our cookie policy to understand how we use cookies to optimize website performance."
};

export default function CookiePolicyPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Cookie Policy", href: "/cookie-policy/" }]} />

      <h1 className="font-outfit text-3xl font-extrabold text-slate-900 mb-6">
        Cookie Policy
      </h1>

      <div className="prose max-w-none text-slate-655 text-sm leading-relaxed space-y-5">
        <p>
          Guruji Surgical Centre uses essential cookies to enhance site navigation and speed up page loading.
        </p>
        <p>
          <strong>1. What are Cookies:</strong> Cookies are small text files placed on your device to remember user configurations, such as menu states or form inputs.
        </p>
        <p>
          <strong>2. Performance Tracking:</strong> We use lightweight, non-invasive cookies (such as Google Analytics placeholders) to understand page visits, mobile responsiveness, and visual performance. We do not track patient identities.
        </p>
        <p>
          <strong>3. Managing Cookies:</strong> You can disable cookies by adjusting your browser settings. Essential website functions will continue to operate normally.
        </p>
      </div>
    </article>
  );
}
