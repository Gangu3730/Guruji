import React from "react";
import { Phone, MessageSquare, MapPin, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/config";
import Link from "next/link";

export const BottomNav: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
      <div className="grid grid-cols-4 h-16">
        {/* Call Link */}
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          id="mobile-cta-call"
          className="flex flex-col items-center justify-center text-slate-700 hover:text-sky-600 transition-colors"
        >
          <Phone className="w-5 h-5 text-sky-600" />
          <span className="text-[10px] mt-1 font-medium font-sans">Call</span>
        </a>

        {/* WhatsApp Link */}
        <a
          href={BUSINESS_INFO.whatsappUrl}
          id="mobile-cta-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center text-slate-700 hover:text-emerald-600 transition-colors"
        >
          <MessageSquare className="w-5 h-5 text-emerald-500" />
          <span className="text-[10px] mt-1 font-medium font-sans">WhatsApp</span>
        </a>

        {/* Directions Link */}
        <a
          href={BUSINESS_INFO.googleMapsEmbed} // Or googleMapsDirections once verified
          id="mobile-cta-directions"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center text-slate-700 hover:text-amber-600 transition-colors"
        >
          <MapPin className="w-5 h-5 text-amber-500" />
          <span className="text-[10px] mt-1 font-medium font-sans">Directions</span>
        </a>

        {/* Book Appointment Link */}
        <Link
          href="/book-appointment/"
          id="mobile-cta-appointment"
          className="flex flex-col items-center justify-center bg-sky-900 text-white hover:bg-sky-850 transition-colors"
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] mt-1 font-semibold font-sans">Book</span>
        </Link>
      </div>
    </div>
  );
};
export default BottomNav;
