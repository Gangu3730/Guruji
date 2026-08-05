import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/UI";
import { UserCheck, Award, CheckCircle, Phone, MessageSquare } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/config";

export const metadata = {
  title: "Meet Dr. Yogesh Taneja - Best Urologist in Gurgaon | Guruji Surgical Centre",
  description: "Verify credentials, medical council registration HN-013952, and qualifications of Pt. B.D. Sharma and NBE alumnus Dr. Yogesh Taneja at Guruji Surgical Centre."
};

export default function OurDoctorsPage() {
  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Our Doctors", href: "/our-doctors/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
        Our Doctors & Specialists
      </h1>
      <p className="text-base md:text-lg text-slate-600 font-medium mb-8 leading-relaxed">
        Verify registrations, qualifications, and clinical specialties of practicing surgeons at Guruji Surgical Centre.
      </p>

      {/* Verification Notice */}
      <div className="bg-sky-50 border border-sky-100 rounded-2xl p-5 mb-10 shadow-sm flex items-start gap-4">
        <UserCheck className="w-5 h-5 text-sky-600 mt-1 flex-shrink-0" />
        <div>
          <h2 className="font-outfit text-base font-bold text-sky-950 mb-1">
            Doctor Profile Verification Policy
          </h2>
          <p className="text-xs text-slate-700 leading-relaxed">
            In compliance with healthcare information standards (YMYL) and national clinical guidelines, Guruji Surgical Centre only lists doctors whose medical council registrations and board certifications have been verified.
          </p>
        </div>
      </div>

      {/* Doctor Card: Dr. Yogesh Taneja */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        
        {/* Profile Image & Quick Details */}
        <div className="lg:col-span-4 flex flex-col items-center bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="relative w-56 h-56 rounded-2xl overflow-hidden border-4 border-white shadow-md mb-5 bg-slate-200">
            <Image
              src="/dr-yogesh-taneja-face.png"
              alt="Dr. Yogesh Taneja - Best Urologist in Gurgaon"
              fill
              className="object-cover"
              priority
            />
          </div>
          <h3 className="font-outfit text-xl font-bold text-slate-900 text-center mb-0.5">
            Dr. Yogesh Taneja
          </h3>
          <p className="text-xs font-semibold text-sky-950 text-center mb-4">
            Urologist, General Surgeon, Laparoscopic Surgeon, Urological Surgeon
          </p>

          <div className="w-full space-y-2 text-xs text-slate-650 border-t border-slate-200 pt-4">
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Experience</span>
              <span className="font-bold text-slate-900">19 Years</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Registration</span>
              <span className="font-bold text-slate-900 text-right">HN-013952 (Haryana Council)</span>
            </div>
          </div>

          <div className="w-full mt-4 flex flex-wrap gap-1.5 justify-center">
            {["Calming", "Reassuring", "Skilled", "Efficient"].map((tag) => (
              <span key={tag} className="bg-sky-50 text-sky-900 text-[11px] font-bold px-2 py-0.5 rounded-md border border-sky-100">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Credentials & Biography */}
        <div className="lg:col-span-8 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600 block mb-1">Board Certified Consultant</span>
            <h2 className="font-outfit text-2xl font-extrabold text-slate-900 tracking-tight">
              Dr. Yogesh Taneja
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              MBBS, MS (General Surgery), DNB (Urology / Genito-Urinary Surgery)
            </p>
          </div>

          <div className="text-sm text-slate-650 leading-relaxed space-y-3 font-sans">
            <p>
              Dr. Yogesh Taneja is an experienced Urologist at Pristyn Care Sheetla Hospital, Gurgaon. He specializes in the diagnosis and treatment of various urological conditions, including kidney stones, prostate enlargement (BPH), urinary tract infections (UTIs), and other urinary disorders in both men and women.
            </p>
            <p>
              With strong expertise in minimally invasive and endoscopic urological procedures, Dr. Taneja focuses on ensuring accurate diagnosis, effective treatment, and faster recovery for his patients. His patient-centric approach and commitment to clinical excellence make him a trusted name in the field of urology.
            </p>
          </div>

          {/* Qualifications & Timeline */}
          <div className="border-t border-slate-200 pt-5">
            <h4 className="font-outfit text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-600" /> Qualifications & Education
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-700 font-sans">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>DNB - Urology/Genito - Urinary Surgery</strong>
                  <p className="text-[11px] text-slate-500">National Board of Examinations, New Delhi (2018)</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>MS - General Surgery</strong>
                  <p className="text-[11px] text-slate-500">Pt. B.D Sharma University of Health Sciences, Rohtak (2012)</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>MBBS</strong>
                  <p className="text-[11px] text-slate-500">Maharshi Dayanand University, Rohtak (2007)</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <Link
              href="/book-appointment/"
              className="flex items-center gap-1.5 bg-sky-900 hover:bg-sky-850 text-white font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm text-xs"
            >
              <Phone className="w-4 h-4" /> Book Appointment
            </Link>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm text-xs"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp Chat
            </a>
          </div>

        </div>
      </div>

      <div className="prose max-w-none text-slate-650 text-xs md:text-sm leading-relaxed space-y-4 border-t border-slate-200 pt-8 font-sans">
        <h3 className="font-outfit text-lg font-bold text-slate-950">Clinical Standards for Practicing Physicians</h3>
        <p>
          Every consultant, surgeon, or andrologist practicing at Guruji Surgical Centre holds a registered degree (MBBS and postgraduate specialties like MS, MCh, or DNB) and is registered with either the Haryana Medical Council or the Medical Council of India.
        </p>
        <p>
          Consultations are available by appointment. For emergency urologist evaluations, please contact our 24-hour reception desk directly.
        </p>
      </div>
    </article>
  );
}
