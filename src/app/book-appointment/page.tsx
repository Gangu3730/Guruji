import React from "react";
import { Breadcrumbs } from "@/components/UI";
import AppointmentForm from "@/components/AppointmentForm";
import { Clock, Phone, MessageSquare, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/config";

export const metadata = {
  title: "Book Urology Appointment | Guruji Surgical Centre Gurgaon",
  description: "Schedule your consultation at Guruji Surgical Centre in Gurugram. Fill out our secure form or contact us via Call or WhatsApp +91 92115 34400."
};

export default function BookAppointmentPage() {
  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Book Appointment", href: "/book-appointment/" }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-4">
        {/* Left Grid: Booking Form */}
        <div className="lg:col-span-7">
          <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
            Book Urology Consultation
          </h1>
          <p className="text-sm md:text-base text-slate-655 mb-8 leading-relaxed">
            Fill out our secure request form to secure your urologist consultation slot. Our desk responds within 15 minutes during business hours.
          </p>

          <AppointmentForm />
        </div>

        {/* Right Grid: Info sidebar */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:mt-24">
          <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 border border-slate-800 shadow-lg">
            <h2 className="font-outfit text-xl font-bold text-white mb-4">Immediate Booking Options</h2>
            
            <div className="flex flex-col gap-5 text-sm font-sans">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-sky-400 mt-0.5" />
                <div>
                  <span className="block font-bold text-slate-300">Appointment Hours</span>
                  <span className="text-slate-400">Open 24 Hours for urgent cases. Regular outpatient visits: 9 AM - 8 PM.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-400 mt-0.5" />
                <div>
                  <span className="block font-bold text-slate-300">Central Helpline</span>
                  <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-sky-300 font-semibold hover:underline">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-emerald-400 mt-0.5" />
                <div>
                  <span className="block font-bold text-slate-300">WhatsApp Fast booking</span>
                  <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-semibold hover:underline">
                    Message Center (+91 92115 34400)
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 mt-0.5" />
                <div>
                  <span className="block font-bold text-slate-300">Address Location</span>
                  <span className="text-slate-400">{BUSINESS_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50/50 border border-amber-200 text-amber-900 rounded-2xl p-5 text-xs md:text-sm leading-relaxed">
            <strong>Important Notice:</strong> If you are experiencing high-grade fever, chills, severe vomiting, or complete inability to pass urine, these are urological warning signs. Please visit our 24-hour surgical clinic immediately or call our helpline for emergency admission.
          </div>
        </div>
      </div>
    </article>
  );
}
