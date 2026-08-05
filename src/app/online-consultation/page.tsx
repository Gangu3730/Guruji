import React from "react";
import { Breadcrumbs } from "@/components/UI";
import AppointmentForm from "@/components/AppointmentForm";
import { Video, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Online Urologist Consultation | Guruji Surgical Centre",
  description: "Consult with our urologists online. Book a digital consultation slot or contact us via Call or WhatsApp +91 92115 34400."
};

export default function OnlineConsultationPage() {
  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Online Consultation", href: "/online-consultation/" }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-4">
        {/* Left Column: Booking Form */}
        <div className="lg:col-span-7">
          <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
            Online Urology Consultations
          </h1>
          <p className="text-sm md:text-base text-slate-655 mb-8 leading-relaxed">
            Schedule a digital video/audio consultation with our urologists. Fill out the request form below to book your remote slot.
          </p>

          <AppointmentForm />
        </div>

        {/* Right Column: Info details */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:mt-24">
          <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6 shadow-sm flex items-start gap-4">
            <Video className="w-6 h-6 text-sky-600 mt-1 flex-shrink-0" />
            <div>
              <h2 className="font-outfit text-lg font-bold text-sky-950 mb-1">
                How Digital Consults Work
              </h2>
              <p className="text-sm text-slate-750 leading-relaxed">
                Once you submit your slot request, our billing desk will share details for online payment. Upon receipt, a secure Google Meet or WhatsApp video call link is generated for your designated consultant.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-outfit text-base font-bold text-slate-950 mb-2 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-sky-600" /> When to Choose Online Consults
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Online consults are highly effective for second opinions, routine lab report reviews, post-surgery follow-ups, and general inquiries. Physical procedures, acute pain, or catheter changes require visiting our Gurugram facility.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
