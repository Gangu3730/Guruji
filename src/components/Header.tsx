"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NAVIGATION, BUSINESS_INFO } from "@/lib/config";
import Logo from "./Logo";
import { Phone, MessageSquare, MapPin, Clock, Menu, X, ChevronDown } from "lucide-react";

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <header className="w-full relative z-40 bg-white shadow-sm border-b border-slate-100">
      {/* 1. Top Utility Bar (Desktop Only) */}
      <div className="hidden lg:block bg-slate-900 text-white font-sans text-xs py-2 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-350">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              {BUSINESS_INFO.hours}
            </span>
            <span className="flex items-center gap-1.5 text-slate-350">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              Sector 7, Gurugram, India
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 text-slate-350 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              {BUSINESS_INFO.phone}
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center" aria-label="Main Navigation">
        <Link href="/" className="flex items-center">
          <Logo />
        </Link>

        {/* Desktop Main Links */}
        <div className="hidden lg:flex items-center gap-6 font-sans text-[15px] font-semibold text-slate-700">
          {NAVIGATION.main.map((item) => {
            const hasChildren = item.children && item.children.length > 0;
            const isLargeDropdown = hasChildren && item.children!.length > 6;
            return (
              <div
                key={item.name}
                className="relative group py-2"
                onMouseEnter={() => hasChildren && setActiveDropdown(item.name)}
                onMouseLeave={() => hasChildren && setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 py-1 text-slate-750 hover:text-sky-900 transition-colors focus:outline-none focus:text-sky-900"
                >
                  {item.name}
                  {hasChildren && <ChevronDown className="w-4 h-4 text-slate-400" />}
                </Link>

                {/* Sub-menu Mega Dropdown */}
                {hasChildren && activeDropdown === item.name && (
                  item.name === "Urology Services" ? (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 top-full bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 flex gap-8 z-50 animate-fade-in w-[820px]"
                    >
                      {/* Column 1: Kidney Stone Hub */}
                      <div className="flex flex-col gap-2 flex-1">
                        <span className="text-xs font-bold text-sky-600 uppercase tracking-widest border-b border-slate-100 pb-2 mb-2 block">
                          Kidney Stone Care
                        </span>
                        <div className="flex flex-col gap-1.5">
                          <Link href="/kidney-stone-treatment-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-semibold">
                            Kidney Stone Overview
                          </Link>
                          <Link href="/rirs-surgery-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            RIRS Laser Surgery
                          </Link>
                          <Link href="/ursl-surgery-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            URSL Laser Procedure
                          </Link>
                          <Link href="/pcnl-surgery-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            PCNL Keyhole Surgery
                          </Link>
                          <Link href="/eswl-treatment-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            ESWL Shockwave Therapy
                          </Link>
                        </div>
                      </div>

                      {/* Column 2: Prostate & Men's Health */}
                      <div className="flex flex-col gap-2 flex-1">
                        <span className="text-xs font-bold text-sky-600 uppercase tracking-widest border-b border-slate-100 pb-2 mb-2 block">
                          Prostate & Men's Health
                        </span>
                        <div className="flex flex-col gap-1.5">
                          <Link href="/prostate-enlargement-treatment-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-semibold">
                            Prostate Overview (BPH)
                          </Link>
                          <Link href="/holep-surgery-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            HoLEP Laser Surgery
                          </Link>
                          <Link href="/male-infertility-treatment-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            Male Infertility Care
                          </Link>
                          <Link href="/andrologist-in-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            Andrologist in Gurgaon
                          </Link>
                        </div>
                      </div>

                      {/* Column 3: General Urology & Diagnostics */}
                      <div className="flex flex-col gap-2 flex-1">
                        <span className="text-xs font-bold text-sky-600 uppercase tracking-widest border-b border-slate-100 pb-2 mb-2 block">
                          General & Diagnostics
                        </span>
                        <div className="flex flex-col gap-1.5">
                          <Link href="/phimosis-treatment-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            Phimosis Treatment
                          </Link>
                          <Link href="/circumcision-surgery-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            Circumcision Surgery
                          </Link>
                          <Link href="/uroflowmetry-test-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            Uroflowmetry Diagnostic
                          </Link>
                          <Link href="/kidney-function-test-gurgaon/" className="px-2.5 py-1.5 text-[13px] text-slate-700 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium">
                            Kidney Function Test
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 top-full bg-white border border-slate-200 rounded-xl shadow-xl p-3 grid gap-1 focus-within:block animate-fade-in z-50 w-[280px]"
                    >
                      {item.children?.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="px-3 py-2 text-[14px] text-slate-650 hover:bg-sky-50 hover:text-sky-900 rounded-lg transition-colors font-medium whitespace-nowrap"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )
                )}
              </div>
            );
          })}
        </div>

        {/* Appointment Button (Desktop) */}
        <div className="hidden lg:block flex-shrink-0">
          <Link
            href="/book-appointment/"
            className="bg-sky-900 hover:bg-sky-850 text-white font-bold text-[15px] px-6 py-3 rounded-xl transition-all shadow-sm font-sans whitespace-nowrap"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Nav Trigger & Call Shortcuts */}
        <div className="flex lg:hidden items-center gap-3">
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="p-2 text-slate-600 hover:text-sky-600 rounded-lg border border-slate-200 bg-slate-50"
            aria-label="Call Guruji Surgical Centre"
          >
            <Phone className="w-5 h-5" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-800 hover:text-sky-900 rounded-lg border border-slate-200 bg-slate-50"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* 3. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-200 shadow-2xl p-4 z-50 max-h-[80vh] overflow-y-auto animate-fade-in">
          <div className="flex flex-col gap-2 font-sans font-semibold text-slate-800">
            {NAVIGATION.main.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isDropdownOpen = activeDropdown === item.name;

              return (
                <div key={item.name} className="border-b border-slate-100 pb-2">
                  <div className="flex justify-between items-center py-2">
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[15px] text-slate-800 hover:text-sky-900 transition-colors"
                    >
                      {item.name}
                    </Link>
                    {hasChildren && (
                      <button
                        onClick={() => toggleDropdown(item.name)}
                        className="p-2 hover:bg-slate-50 rounded-lg"
                        aria-label={`Toggle ${item.name} sub-menu`}
                      >
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 transition-transform ${
                            isDropdownOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Mobile Dropdown Sub-links */}
                  {hasChildren && isDropdownOpen && (
                    <div className="pl-4 pr-2 py-1 bg-slate-50 rounded-lg grid grid-cols-1 gap-2.5 mt-1">
                      {item.children?.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-1 text-[15px] text-slate-600 hover:text-sky-900 font-medium"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Mobile CTAs */}
            <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 gap-3">
              <Link
                href="/book-appointment/"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center bg-sky-900 hover:bg-sky-850 text-white font-bold py-3 rounded-xl transition-all shadow-md"
              >
                Book Appointment
              </Link>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp Assistance
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
export default Header;
