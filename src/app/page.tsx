import React from "react";
import Link from "next/link";
import Image from "next/image";
import HeroContactForm from "@/components/HeroContactForm";
import { BUSINESS_INFO } from "@/lib/config";
import { getClinicSchema } from "@/lib/schema";
import { Phone, MessageSquare, Calendar, ShieldCheck, HeartPulse, ChevronRight, Activity, Award, UserCheck, HelpCircle, Clock, CheckCircle } from "lucide-react";

export default function Home() {
  const clinicSchema = getClinicSchema();

  const services = [
    {
      title: "Kidney Stone Care",
      desc: "Advanced laser procedures including RIRS, FANS-RIRS, PCNL, and ESWL lithotripsy for painless stone removal.",
      href: "/kidney-stone-treatment-gurgaon/",
      features: ["RIRS Surgery", "PCNL & Mini-PCNL", "Laser Lithotripsy"],
      image: "/kidney-stone-laser.jpg"
    },
    {
      title: "Prostate Health",
      desc: "Complete evaluation and surgical solutions for benign prostatic enlargement (BPH) and prostatitis.",
      href: "/prostate-enlargement-treatment-gurgaon/",
      features: ["HoLEP Laser Surgery", "TURP Procedure", "PSA Test & Screening"],
      image: "/clinic-interior.jpg"
    },
    {
      title: "Men's Health & Andrology",
      desc: "Expert, respectful diagnosis for male infertility, varicocele, azoospermia, and microscopic retrieval.",
      href: "/male-infertility-treatment-gurgaon/",
      features: ["Andrologist Consults", "Varicocele Repair", "Micro-TESE Surgery"],
      image: "/andrology-lab.jpg"
    },
    {
      title: "General Urology & Diagnostics",
      desc: "Patient-friendly care for urinary tract infections (UTI), phimosis, circumcision, and diagnostic flow scans.",
      href: "/phimosis-treatment-gurgaon/",
      features: ["Phimosis & Circumcision", "UTI Treatment", "Uroflowmetry scan"],
      image: "/urology-diagnostics.jpg"
    }
  ];

  const faqItems = [
    {
      question: "Is Guruji Surgical Centre open 24 hours?",
      answer: "Yes, Guruji Surgical Centre operates 24 hours a day, 7 days a week, for emergency admissions, urgent consultations, and pre-booked surgeries in Gurugram."
    },
    {
      question: "What is the contact number to book an appointment?",
      answer: "You can book a urology or surgical consultation by calling our central helpline at +91 92115 34400 or messaging us directly on WhatsApp."
    },
    {
      question: "Which urology diagnostics tests are performed at the Gurgaon facility?",
      answer: "We perform complete diagnostic services including Uroflowmetry, Cystoscopy, Semen Analysis, Prostate Biopsy, and Urodynamic evaluations."
    },
    {
      question: "Does the centre offer cashless treatment for kidney stone surgery?",
      answer: "Guruji Surgical Centre works with leading TPAs and health insurance providers in Gurugram to support cashless processing. Verification is done prior to admission."
    }
  ];

  return (
    <div className="font-sans bg-slate-50 min-h-screen">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/clinic-interior.jpg"
            alt="Guruji Surgical Centre - Best Urology Hospital in Gurgaon"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#0284c7,transparent_50%)] opacity-35 z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-sky-900/60 border border-sky-700/60 rounded-full px-3 py-1 text-xs font-semibold text-sky-300 w-fit uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" /> {BUSINESS_INFO.hours}
            </div>
            <h1 className="font-outfit text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white">
              Advanced Urology Care & Surgical Excellence in Gurgaon
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-350 max-w-2xl leading-relaxed">
              Guruji Surgical Centre offers premium urology solutions, specialized laser surgeries (RIRS, HoLEP), and male fertility diagnostics at Sector 7, Gurugram. Consult the <strong>best urologists in Gurgaon</strong> today.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <Link
                href="/book-appointment/"
                data-track="hero-book-consultation"
                className="flex items-center gap-2 bg-sky-600 hover:bg-sky-505 text-white font-bold px-6 py-4 rounded-xl transition-all shadow-md font-sans text-sm focus:ring-2 focus:ring-sky-400"
              >
                <Calendar className="w-5 h-5" />
                Book Consultation
              </Link>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="hero-whatsapp-us"
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-4 rounded-xl transition-all shadow-md font-sans text-sm focus:ring-2 focus:ring-emerald-400"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Hero Right: Consultation Lead Capture Form */}
          <HeroContactForm />

        </div>
      </section>

      {/* Trust & E-E-A-T Strip */}
      <section className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center font-sans text-xs md:text-sm font-semibold text-slate-700">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-5 h-5 text-sky-600" />
            <span>Open 24 Hours Care</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <HeartPulse className="w-5 h-5 text-sky-600" />
            <span>Patient-Centric Ethics</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <UserCheck className="w-5 h-5 text-sky-600" />
            <span>Registered Medical Team</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Award className="w-5 h-5 text-sky-600" />
            <span>Sourced Clinical Guides</span>
          </div>
        </div>
      </section>

      {/* Dynamic Surgeon Profile / Google E-E-A-T Section */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Meet Dr. Yogesh Taneja – Lead Urology Specialist Gurgaon
            </h2>
            <p className="font-sans text-slate-600 text-base leading-relaxed">
              If you are looking for the <strong>best urologist in Gurgaon</strong> or need a trusted <strong>urologist near me</strong>, consult Dr. Yogesh Taneja at Guruji Surgical Centre. We provide premium <strong>urology treatment in Gurgaon</strong> with a patient-centric, calming approach.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Dr. Photo & Quick Details */}
            <div className="lg:col-span-5 flex flex-col items-center bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden border-4 border-white shadow-lg mb-6 bg-slate-200">
                <Image
                  src="/dr-yogesh-taneja-face.png"
                  alt="Dr. Yogesh Taneja - Best Urology Doctor in Gurgaon"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <h3 className="font-outfit text-2xl font-bold text-slate-900 text-center mb-1">
                Dr. Yogesh Taneja
              </h3>
              <p className="font-sans text-sm font-semibold text-sky-900 text-center mb-4 leading-normal">
                Urologist, General Surgeon, Laparoscopic Surgeon, Urological Surgeon
              </p>
              
              <div className="w-full space-y-3.5 font-sans text-xs md:text-sm text-slate-700 border-t border-slate-200 pt-5">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-500">Experience</span>
                  <span className="font-bold text-slate-900">19 Years Experience</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-slate-500">Registration</span>
                  <span className="font-bold text-slate-900 text-right">Haryana Medical Council HN-013952</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-slate-500">Consultation Fees</span>
                  <span className="font-bold text-slate-900">Transparent Pricing Policies</span>
                </div>
              </div>
              
              <div className="w-full mt-6 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-2">
                <span className="font-outfit font-bold text-slate-900 text-xs uppercase tracking-wider">Patient Care Qualities</span>
                <div className="flex flex-wrap gap-2">
                  {["Calming", "Reassuring", "Clear Communicator", "Skilled", "Efficient"].map((tag) => (
                    <span key={tag} className="bg-sky-50 border border-sky-100 text-sky-900 text-xs font-bold px-2.5 py-1 rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Dr. Details, Bio, Education */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 block mb-1">Surgeon Profile</span>
                <h2 className="font-outfit text-3xl font-extrabold text-slate-900 tracking-tight">
                  Professional Bio & Clinical Background
                </h2>
              </div>

              <div className="font-sans text-sm md:text-base text-slate-650 leading-relaxed space-y-4">
                <p>
                  Dr. Yogesh Taneja is a highly-qualified <strong>urologist in Gurgaon</strong> and an experienced laparoscopic and reconstructive urological surgeon. He specializes in the diagnosis, evaluation, and therapeutic management of various complex urological conditions, including kidney stones, prostate enlargement (BPH), urinary tract infections (UTIs), and other urinary disorders in both men and women.
                </p>
                <p>
                  With strong expertise in minimally invasive and endoscopic urological procedures, Dr. Taneja focuses on ensuring accurate diagnosis, effective treatment, and faster recovery for his patients. As a leading <strong>urology doctor in Gurgaon</strong>, his patient-centric approach and commitment to clinical excellence make him a trusted name in the field of urology.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h4 className="font-outfit text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-sky-600" /> Education & Qualifications
                </h4>
                <ul className="space-y-3 font-sans text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>DNB - Urology / Genito - Urinary Surgery</strong>
                      <p className="text-xs text-slate-500">National Board of Examinations, New Delhi (2018)</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>MS - General Surgery</strong>
                      <p className="text-xs text-slate-500">Pt. B.D Sharma University of Health Sciences, Rohtak (2012)</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>MBBS</strong>
                      <p className="text-xs text-slate-500">Maharshi Dayanand University, Rohtak (2007)</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-4 pt-6">
                <Link
                  href="/book-appointment/"
                  className="flex items-center gap-2 bg-sky-900 hover:bg-sky-850 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-sm text-sm"
                >
                  <Phone className="w-4 h-4" /> Book Appointment
                </Link>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-sm text-sm"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp Chat
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Commercial Priority Service Mappings & Consultations Grid */}
      <section className="py-16 md:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Urology Consultation & Hospital Services in Gurugram
            </h2>
            <p className="font-sans text-slate-600 text-base leading-relaxed">
              Guruji Surgical Centre is equipped to serve as a leading <strong>urology hospital in Gurgaon</strong>, helping you access registered <strong>urology doctors in Gurugram</strong>. We provide transparent fee structures and outpatient support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
            
            {/* Box 1 */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <span className="block p-3 bg-sky-50 text-sky-950 rounded-xl w-fit mb-4">
                  <UserCheck className="w-6 h-6 text-sky-900" />
                </span>
                <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                  Urology Consultation Gurgaon
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Comprehensive clinical checkup and custom treatment mapping. Consult our leading <strong>urology specialist Gurgaon</strong>.
                </p>
              </div>
              <Link href="/book-appointment/" className="text-xs font-bold text-sky-900 hover:underline flex items-center gap-1">
                Book Consultation <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Box 2 */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <span className="block p-3 bg-sky-50 text-sky-950 rounded-xl w-fit mb-4">
                  <Award className="w-6 h-6 text-sky-900" />
                </span>
                <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                  Second-Opinion Urology
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Request a reliable, pre-surgery evaluation. Dr. Taneja is a trusted <strong>second-opinion urologist Gurgaon</strong>.
                </p>
              </div>
              <Link href="/second-opinion/" className="text-xs font-bold text-sky-900 hover:underline flex items-center gap-1">
                Get Second Opinion <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Box 3 */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <span className="block p-3 bg-sky-50 text-sky-950 rounded-xl w-fit mb-4">
                  <Clock className="w-6 h-6 text-sky-900" />
                </span>
                <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                  Online Consultations
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Secure tele-health portal for patients seeking an <strong>online urologist consultation</strong> across Delhi NCR.
                </p>
              </div>
              <Link href="/online-consultation/" className="text-xs font-bold text-sky-900 hover:underline flex items-center gap-1">
                Consult Online <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Box 4 */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <span className="block p-3 bg-sky-50 text-sky-950 rounded-xl w-fit mb-4">
                  <Phone className="w-6 h-6 text-sky-900" />
                </span>
                <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                  Clear & Transparent Fees
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Access cost transparency and pocket-friendly <strong>urologist fees in Gurgaon</strong> for both RIRS and HoLEP.
                </p>
              </div>
              <Link href="/patient-information/" className="text-xs font-bold text-sky-900 hover:underline flex items-center gap-1">
                Check Patient Info <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

          <div className="mt-12 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl font-sans">
              <h4 className="font-outfit text-xl font-bold text-slate-900 mb-1">
                Ready to Consult a Urology Expert?
              </h4>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                Click below to <strong>book urologist appointment Gurgaon</strong> at our Sector 7 facility. Guruji Surgical Centre represents the <strong>best urology hospital in Gurgaon</strong> for patient-centric care.
              </p>
            </div>
            <Link
              href="/book-appointment/"
              className="bg-sky-900 hover:bg-sky-850 text-white font-bold text-xs md:text-sm px-6 py-3.5 rounded-xl transition-all shadow-md font-sans whitespace-nowrap"
            >
              Book Urology Appointment Gurgaon
            </Link>
          </div>

        </div>
      </section>

      {/* Specialties Services Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Specialized Urology Services in Gurugram
          </h2>
          <p className="font-sans text-sm md:text-base text-slate-600">
            We provide evidence-based, medically safe evaluations and outpatient/inpatient procedures under strict Indian clinical standards. Consult our leading <strong>urologist in Delhi NCR</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                {service.image && (
                  <div className="relative w-full h-56 border-b border-slate-100 bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 md:p-8">
                  <h3 className="font-outfit text-xl md:text-2xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm md:text-base text-slate-650 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6 font-sans text-xs text-slate-700 font-medium">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-sky-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-6 md:px-8 pb-6 md:pb-8">
                <Link
                  href={service.href}
                  className="flex items-center gap-1.5 text-sky-900 font-bold hover:text-sky-700 transition-colors text-sm"
                >
                  Learn More <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Guruji Surgical Centre */}
      <section className="bg-slate-900 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-outfit text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-6">
                Patient-First Urology Care
              </h2>
              <div className="space-y-6 font-sans text-slate-350 text-sm md:text-base leading-relaxed">
                <p>
                  At Guruji Surgical Centre, we put our patients first. We provide simple, clear, and effective treatment options for all urology and stone problems.
                </p>
                <p>
                  Our doctors focus on quick recovery and gentle procedures, choosing surgery only when it is absolutely necessary for your health.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-8 font-sans text-xs font-semibold text-slate-100">
                <div className="p-4 bg-slate-850 rounded-xl border border-slate-800">
                  <span className="block text-sky-400 font-bold text-lg mb-1">Open 24 Hours</span>
                  Continuous outpatient assistance & emergency bed support.
                </div>
                <div className="p-4 bg-slate-850 rounded-xl border border-slate-800">
                  <span className="block text-sky-400 font-bold text-lg mb-1">State of the Art OT</span>
                  Equipped for flexible endoscopes & high-power Holmium lasers.
                </div>
              </div>
            </div>

            {/* Quick Contact Info Box */}
            <div className="bg-white text-slate-900 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col gap-6">
              <h3 className="font-outfit text-xl md:text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                Appointment Assistance
              </h3>
              <div className="flex flex-col gap-4 font-sans text-sm text-slate-700">
                <div>
                  <span className="block font-bold text-xs text-slate-500 uppercase tracking-wider mb-1">Location Address</span>
                  <p>{BUSINESS_INFO.address}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="block font-bold text-xs text-slate-500 uppercase tracking-wider mb-1">Phone Number</span>
                    <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="font-bold text-sky-900 hover:underline">
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                  <div>
                    <span className="block font-bold text-xs text-slate-500 uppercase tracking-wider mb-1">WhatsApp Chat</span>
                    <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-600 hover:underline">
                      +91 92115 34400
                    </a>
                  </div>
                </div>
              </div>
              <Link
                href="/book-appointment/"
                className="w-full text-center bg-sky-900 hover:bg-sky-850 text-white font-bold py-3.5 rounded-xl transition-all shadow font-sans text-sm"
              >
                Request Slot
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Patient FAQs */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-outfit text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-slate-500 text-sm">
            Quick educational summaries about our services, admissions, and facilities.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqItems.map((faq, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <h4 className="font-outfit font-bold text-slate-900 text-base md:text-lg mb-2 flex items-start gap-2.5">
                <HelpCircle className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                {faq.question}
              </h4>
              <p className="font-sans text-xs md:text-sm text-slate-600 leading-relaxed pl-7">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Legal Disclaimers */}
      <section className="bg-slate-100 py-10 border-t border-slate-200 font-sans text-xs text-slate-500 text-center">
        <div className="max-w-4xl mx-auto px-4 leading-relaxed">
          <p className="mb-2">
            <strong>Guruji Surgical Centre</strong> is a registered surgical clinic operating in Gurugram (Gurgaon), Haryana, India. All content published is for educational and information purposes only.
          </p>
          <p>
            Individual medical outcomes and stone recovery timelines vary. Consultation and diagnostics must be performed by registered medical practitioners.
          </p>
        </div>
      </section>
    </div>
  );
}

export const metadata = {
  title: "Best Urologist in Gurgaon & Gurugram | Guruji Surgical Centre",
  description: "Consult Dr. Yogesh Taneja, the best urology doctor in Gurgaon at Guruji Surgical Centre. 19+ yrs experience in kidney stones (RIRS), BPH (HoLEP), and male infertility."
};
