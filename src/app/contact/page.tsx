import React from "react";
import { Breadcrumbs } from "@/components/UI";
import AppointmentForm from "@/components/AppointmentForm";
import { BUSINESS_INFO } from "@/lib/config";
import { Phone, Mail, MapPin, Clock, Navigation, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Contact and Location | Guruji Surgical Centre Gurgaon",
  description: "Get contact details, phone, email, directions, and parking details for Guruji Surgical Centre in Sector 7 Gurugram. Call +91 92115 34400."
};

export default function ContactPage() {
  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Contact & Location", href: "/contact/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2 mt-4">
        Contact & Location Details
      </h1>
      <p className="text-sm md:text-base text-slate-655 mb-10 leading-relaxed max-w-3xl">
        Get directions, contact coordinates, and parking support for Guruji Surgical Centre in Gurugram, Haryana.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Coordinates */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
            <h2 className="font-outfit text-xl font-bold text-slate-990 border-b border-slate-100 pb-3">
              Official Center NAP
            </h2>
            <div className="flex flex-col gap-4 font-sans text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-slate-900">Registered Address</span>
                  <span>{BUSINESS_INFO.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-slate-900">Phone Helpline</span>
                  <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-sky-900 font-semibold hover:underline">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-slate-900">Email Address</span>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="text-sky-900 font-semibold hover:underline">
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-slate-900">Hours of Operation</span>
                  <span>{BUSINESS_INFO.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Location & Directions guide */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-lg">
            <h3 className="font-outfit text-lg font-bold mb-4 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-sky-400" /> Getting Here
            </h3>
            <ul className="space-y-3 font-sans text-xs text-slate-300 leading-normal">
              <li>
                <strong>Opposite Landmark:</strong> Located directly opposite the Radha Krishan Mandir.
              </li>
              <li>
                <strong>Street Landmark:</strong> Right next to Gurdwara Street in New Colony, Sector 7.
              </li>
              <li>
                <strong>Parking:</strong> Client parking area is available directly in front of Shiv Shakti Towers.
              </li>
              <li>
                <strong>Metro Access:</strong> The nearest metro station is HUDA City Centre (approx 15-20 mins away via auto/cab).
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Appointment Form & Interactive Map */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Form */}
          <div>
            <h3 className="font-outfit text-xl font-bold text-slate-900 mb-4">Request a Visit Slot</h3>
            <AppointmentForm />
          </div>

          {/* Google Map */}
          <div>
            <h3 className="font-outfit text-xl font-bold text-slate-900 mb-3">Location Map</h3>
            <div className="w-full h-80 rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative">
              <iframe
                title="Guruji Surgical Centre Interactive Map"
                src={BUSINESS_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

      </div>
    </article>
  );
}
