import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/UI";
import HeroContactForm from "@/components/HeroContactForm";
import { 
  MapPin, Clock, Phone, Mail, Navigation, Award, CheckCircle, 
  HelpCircle, ShieldCheck, HeartPulse, Building2 
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/config";

export const metadata = {
  title: "Best Urologist in Gurgaon & Gurugram | Guruji Surgical Centre Location",
  description: "Find the best urologists and urology doctor in Gurgaon near me at Sector 7. Direct maps, GMB citation, consultation fees, and laser stone surgery.",
  keywords: "Best urologist in Gurgaon, Best urologists in Gurgaon, Urologist in Gurgaon, Urologist in Gurugram, Urology doctor in Gurgaon, Urology doctors in Gurugram, Best urology doctor in Gurgaon, Best urology hospital in Gurgaon, Urology hospital in Gurgaon, Urology treatment in Gurgaon, Urologist in Delhi NCR, Urologist near me, Urology specialist Gurgaon, Urology consultation Gurgaon, Book urologist appointment Gurgaon, Online urologist consultation, Urologist fees in Gurgaon, Second-opinion urologist Gurgaon"
};

export default function GurgaonLocationPage() {
  const gmbSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": "https://gurujisurgicalcentre.com/#clinic",
    "name": "Guruji Surgical Centre",
    "url": "https://gurujisurgicalcentre.com/urologist-gurgaon-location/",
    "logo": "https://gurujisurgicalcentre.com/logo.png",
    "image": "https://gurujisurgicalcentre.com/clinic-interior.jpg",
    "telephone": BUSINESS_INFO.phoneRaw,
    "email": BUSINESS_INFO.email,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Shiv Shakti Towers, Plot No. 22-L, Opposite Radha Krishan Mandir, Near Gurdwara Street, New Colony, Sector 7",
      "addressLocality": "Gurugram",
      "addressRegion": "Haryana",
      "postalCode": "122001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.4719,
      "longitude": 77.0197
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "hasMap": "https://maps.app.goo.gl/gurujisurgicalcentre",
    "medicalSpecialty": ["Urology", "Surgery"]
  };

  const neighborhoods = [
    "Sector 7 & New Colony", "Sector 14 & Sector 15", "DLF Phase 1, 2, 3, 4, 5", 
    "MG Road & IFFCO Chowk", "Golf Course Road & Sector 56", "Sohna Road & Subhash Chowk", 
    "Sadar Bazar Gurugram", "Patel Nagar & Rajiv Chowk", "Palam Vihar & Sector 23", 
    "Gurgaon Rural & Sector 4/5", "Delhi NCR & Border Regions"
  ];

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gmbSchema) }}
      />

      <Breadcrumbs items={[{ name: "Gurugram Location", href: "/urologist-gurgaon-location/" }]} />

      {/* Main Header / Banner Section */}
      <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-6 md:p-12 mb-10 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#0284c7,transparent_45%)] opacity-30" />
        <div className="relative z-10 max-w-4xl flex flex-col gap-4">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-widest bg-sky-950/60 px-3 py-1 rounded-full border border-sky-850 inline-block w-fit">
            📍 GMB Citation & Directions Hub
          </span>
          <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Urology Hospital & Surgical Centre in Gurgaon
          </h1>
          <p className="text-base md:text-lg text-slate-350 max-w-3xl leading-relaxed">
            Consult the <strong>best urologists in Gurgaon</strong> for advanced laser surgeries, kidney stone dust vaporization (RIRS, PCNL), and prostate treatments (HoLEP) at Sector 7, Gurugram.
          </p>
        </div>
      </div>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left column - Location Details (8 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          
          {/* Section 1: NAP & Direct Maps Link */}
          <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6">
              Verified GMB Local Citation
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-sm text-slate-700">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block font-bold text-slate-900">Clinic Name</span>
                    <strong>Guruji Surgical Centre</strong>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block font-bold text-slate-900">Address Details</span>
                    <span>Shiv Shakti Towers, Plot No. 22-L, Opposite Radha Krishan Mandir, Near Gurdwara Street, New Colony, Sector 7, Gurugram, Haryana 122001, India</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block font-bold text-slate-900">Operational Hours</span>
                    <span>{BUSINESS_INFO.hours}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block font-bold text-slate-900">Direct Helpline</span>
                    <strong>{BUSINESS_INFO.phone}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Live Google Map Embed */}
            <div className="relative w-full h-[400px] rounded-2xl overflow-hidden border border-slate-250 mb-6 bg-slate-100 shadow-inner">
              <iframe
                title="Guruji Surgical Centre Verified Location Map"
                src={BUSINESS_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full"
              ></iframe>
            </div>
          </section>

          {/* Section 2: Patient Navigation Guide (Landmarks & Access) */}
          <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Local Landmarks & Transport Directions
            </h2>
            <div className="font-sans text-sm md:text-base text-slate-650 leading-relaxed space-y-4">
              <p>
                Guruji Surgical Centre is situated in the heart of Sector 7, Gurgaon. If you are searching for a trusted <strong>urologist near me</strong> or looking to get quality <strong>urology treatment in Gurgaon</strong>, our center is highly accessible by private and public transport.
              </p>
              <ul className="list-disc pl-5 space-y-2.5 text-slate-700">
                <li><strong>Radha Krishan Mandir Landmark:</strong> We are situated directly opposite the historic Radha Krishan Mandir in New Colony, Gurugram.</li>
                <li><strong>Gurdwara Street Landmark:</strong> The clinic entrance is near Gurdwara Street, facilitating easy drop-off and short-term parking.</li>
                <li><strong>Metro Connectivity:</strong> The nearest metro access is IFFCO Chowk Metro Station and MG Road Metro Station (Yellow Line), located approximately 15 minutes away.</li>
                <li><strong>Road Access:</strong> Easily accessible via Old Delhi Road, Sector 14 market street, and sheetla mata road.</li>
              </ul>
            </div>
          </section>

          {/* Section 3: Neighborhoods Served Map */}
          <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Key Localities Served in Gurgaon & Delhi NCR
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Patients visit Guruji Surgical Centre from several prominent areas across Haryana and Delhi:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {neighborhoods.map((loc, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-150 rounded-xl p-3 text-center text-xs font-semibold text-slate-800 shadow-sm flex items-center justify-center">
                  {loc}
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Comprehensive Local FAQs (Keywords Loaded) */}
          <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm font-sans">
            <h2 className="font-outfit text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6">
              Gurugram Location FAQs
            </h2>
            
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h4 className="font-outfit text-base font-bold text-slate-900 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                  Who is the best urologist in Gurgaon for laser kidney stone surgery?
                </h4>
                <p className="text-sm text-slate-650 mt-2 leading-relaxed">
                  Dr. Yogesh Taneja is recognized as one of the <strong>best urologists in Gurgaon</strong> with 19 years of surgical experience. He specializes in high-precision laser lithotripsy, flexible RIRS, and endoscopic PCNL procedures for stone fragmentation at Guruji Surgical Centre.
                </p>
              </div>

              <div className="border-b border-slate-100 pb-4">
                <h4 className="font-outfit text-base font-bold text-slate-900 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                  What are the consultation fees at Guruji Surgical Centre?
                </h4>
                <p className="text-sm text-slate-650 mt-2 leading-relaxed">
                  The urologist fees in Gurgaon at Guruji Surgical Centre are highly transparent. Basic urology consultations are priced reasonably to ensure accessible care, with complete insurance check support. For exact outpatient fees, please call our 24-hour reception desk.
                </p>
              </div>

              <div className="border-b border-slate-100 pb-4">
                <h4 className="font-outfit text-base font-bold text-slate-900 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                  Do you offer second-opinion urologist services in Gurgaon?
                </h4>
                <p className="text-sm text-slate-650 mt-2 leading-relaxed">
                  Yes, we offer comprehensive <strong>second-opinion urologist Gurgaon</strong> consultations. Patients can submit their prior NCCT scans or ultrasound results online or visit our clinic for a detailed diagnostic review before choosing laser therapy.
                </p>
              </div>

              <div>
                <h4 className="font-outfit text-base font-bold text-slate-900 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                  Is Guruji Surgical Centre recognized as a urology hospital in Gurgaon?
                </h4>
                <p className="text-sm text-slate-650 mt-2 leading-relaxed">
                  Yes, Guruji Surgical Centre functions as a premium, fully-equipped <strong>urology hospital in Gurgaon</strong>, providing 24-hour admission care, flexible endoscopes, diagnostics, and modern operating theaters for all minimally invasive treatments.
                </p>
              </div>
            </div>
          </section>

        </div>

        {/* Right column - Sidebar Form & Insurance (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          
          {/* Staging Lead Capture Form */}
          <HeroContactForm />

          {/* Cashless Insurance Partners card */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-lg border border-slate-800 font-sans">
            <h4 className="font-outfit font-bold text-lg mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-sky-400" /> Cashless Care & TPAs
            </h4>
            <p className="text-xs text-slate-350 leading-relaxed mb-6">
              Guruji Surgical Centre supports complete cashless pre-authorization for surgical procedures. We coordinate directly with all leading insurance networks:
            </p>
            <ul className="space-y-3 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> All Major Private Insurances Supported
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Cashless Pre-Auth Assistance in 30 Mins
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Transparent Billing (No Hidden Charges)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Corporate Health Schemes Covered
              </li>
            </ul>
          </div>

          {/* Dr. credentials quick card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm font-sans flex flex-col items-center text-center">
            <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-slate-200 mb-4 bg-slate-50">
              <Image 
                src="/dr-yogesh-taneja-face.png" 
                alt="Dr. Yogesh Taneja Lead Urological Surgeon"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest">Lead Specialist</span>
            <h5 className="font-outfit font-bold text-base text-slate-900 mt-0.5">Dr. Yogesh Taneja</h5>
            <p className="text-xs text-slate-500 mt-1">MBBS, MS - Surgery, DNB - Urology</p>
            <p className="text-xs text-slate-650 mt-3 leading-normal px-2">
              Practicing urological and laparoscopic surgery in Delhi NCR for 19+ years.
            </p>
            <Link 
              href="/our-doctors/" 
              className="mt-4 text-xs font-bold text-sky-900 hover:text-sky-700 underline"
            >
              Verify Profile Credentials
            </Link>
          </div>

        </div>

      </div>
    </article>
  );
}
