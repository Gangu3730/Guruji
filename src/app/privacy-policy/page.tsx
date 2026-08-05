import React from "react";
import { Breadcrumbs } from "@/components/UI";

export const metadata = {
  title: "Privacy Policy | Guruji Surgical Centre Gurgaon",
  description: "Read our privacy policy regarding how we protect lead form data and handle user privacy."
};

export default function PrivacyPolicyPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy-policy/" }]} />

      <h1 className="font-outfit text-3xl font-extrabold text-slate-900 mb-6">
        Privacy Policy
      </h1>

      <div className="prose max-w-none text-slate-655 text-sm leading-relaxed space-y-5">
        <p>
          Guruji Surgical Centre prioritizes patient data confidentiality and complies with healthcare privacy practices.
        </p>
        <p>
          <strong>1. Data Collection:</strong> We collect personal details (such as name, phone number, and preferred consult dates) through our appointment booking forms only to schedule consult slots. We do not request or store sensitive diagnostic results or medical history on this server.
        </p>
        <p>
          <strong>2. Data Usage:</strong> Collected data is shared only with our in-house administrative desks and medical registry staff. It is never sold, shared, or distributed to third-party marketing companies.
        </p>
        <p>
          <strong>3. Patient Security:</strong> We do not log patient identities in URLs or client-side JavaScript logs. Our forms transmit details securely using encrypted protocols (HTTPS).
        </p>
      </div>
    </article>
  );
}
