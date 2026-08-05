import React from "react";
import Link from "next/link";
import { NAVIGATION, BUSINESS_INFO } from "@/lib/config";
import Logo from "./Logo";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-350 border-t-4 border-sky-600 font-sans py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="inline-block text-white">
              <Logo iconOnly={false} className="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Guruji Surgical Centre offers premium, patient-centric urological and andrological care. Our 24-hour facility is designed for maximum safety, comfort, and clinical excellence.
            </p>
            <div className="flex flex-col gap-2.5 text-sm mt-2 text-slate-300">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>{BUSINESS_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-base font-bold tracking-wide font-outfit">Quick Navigation</h4>
            <ul className="space-y-2 text-sm font-medium">
              {NAVIGATION.footer.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-slate-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Trust & Legal */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-base font-bold tracking-wide font-outfit">Clinic Trust & Credentials</h4>
            <ul className="space-y-2 text-sm font-medium">
              {NAVIGATION.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-slate-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location Map Preview */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-base font-bold tracking-wide font-outfit">Our Location</h4>
            <div className="flex items-start gap-2 text-sm text-slate-400">
              <MapPin className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            {/* Interactive Static Preview of Google Maps */}
            <div className="w-full h-32 rounded-lg overflow-hidden border border-slate-700 bg-slate-850 relative group">
              <iframe
                title="Guruji Surgical Centre Location Map"
                src={BUSINESS_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-75 group-hover:opacity-100 transition-opacity"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer Row */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-xs leading-relaxed text-slate-400">
          <p className="mb-4">
            <strong>Medical Disclaimer:</strong> The information provided on this website is for general educational and informational purposes only. It is not intended to substitute for professional medical advice, diagnosis, treatment, or care. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a urological condition or treatment. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
          </p>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-[11px] text-slate-500">
            <span>
              &copy; {new Date().getFullYear()} Guruji Surgical Centre. All rights reserved. Registered under Gurugram Local Business standards.
            </span>
            <span>
              Designed for top core web vitals and WCAG accessibility standards.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
