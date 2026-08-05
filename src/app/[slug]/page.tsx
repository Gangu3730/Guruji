import React from "react";
import { notFound } from "next/navigation";
import { SEO_KEYWORD_MAP } from "@/../data/seo-keyword-map";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { getMedicalWebPageSchema, getFaqSchema } from "@/lib/schema";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all urology services to compile them as SSG
export async function generateStaticParams() {
  return Object.keys(SEO_KEYWORD_MAP).map((key) => ({
    slug: SEO_KEYWORD_MAP[key].slug
  }));
}

// Generate unique metadata per service page
export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const item = SEO_KEYWORD_MAP[`/${resolvedParams.slug}/`];
  if (!item) return {};

  return {
    title: item.title,
    description: item.description,
    alternates: {
      canonical: item.canonicalUrl
    },
    openGraph: {
      title: item.title,
      description: item.description,
      url: item.canonicalUrl,
      type: "website"
    }
  };
}

export default async function ServicePage({ params }: PageProps) {
  const resolvedParams = await params;
  const item = SEO_KEYWORD_MAP[`/${resolvedParams.slug}/`];
  if (!item) {
    notFound();
  }

  // Inject dynamic JSON-LD medical schema
  const medicalSchema = getMedicalWebPageSchema(item.url, item.pageName, item.description);
  const faqSchema = item.faqs && item.faqs.length > 0 ? getFaqSchema(item.faqs) : null;

  // Dynamically compile content sections based on parent topic
  let overviewContent: React.ReactNode;
  let indicationsContent: React.ReactNode;
  let diagnosisContent: React.ReactNode;
  let procedureContent: React.ReactNode;
  let recoveryContent: React.ReactNode;
  let costContent: React.ReactNode;

  if (item.parentTopic === "Kidney Stone Hub") {
    overviewContent = (
      <>
        <p>
          {item.pageName} at Guruji Surgical Centre provides specialized clinical solutions to address kidney stones (renal calculi) of all sizes. Mineral deposits form crystallization matrices in the renal calyces, causing severe pain and potential blockages when they shift into the ureter.
        </p>
        <p>
          We employ advanced Holmium Laser systems to break down stones into fine dust, facilitating painless discharge. Our protocols are strictly aligned with the European Association of Urology (EAU) guidelines to guarantee clinical safety.
        </p>
      </>
    );
    indicationsContent = (
      <>
        <p>
          Patients presenting with kidney stones typically seek urological assessment upon experiencing active warning signs. Typical symptoms and indicators include:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Severe Flank Pain:</strong> Intense pain in the back and side, radiating to the lower abdomen.</li>
          <li><strong>Hematuria:</strong> Pink, red, or dark brown urine indicating friction in the urinary tract.</li>
          <li><strong>Dysuria:</strong> A sharp burning sensation during urination or sudden urinary urgency.</li>
          <li><strong>Systemic Signs:</strong> Persistent nausea, vomiting, or low-grade fever if an infection is present.</li>
        </ul>
      </>
    );
    diagnosisContent = (
      <>
        <p>
          An accurate pre-operative diagnostic checkup is mandatory to locate the stones and evaluate kidney function. Our urology diagnostics include:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>NCCT KUB:</strong> High-resolution Non-Contrast Computed Tomography is the gold standard diagnostic check.</li>
          <li><strong>Ultrasound Abdomen & Pelvis:</strong> For initial sizing and checking post-void residue.</li>
          <li><strong>Kidney Function Test (KFT):</strong> Serum creatinine and blood urea nitrogen checks to measure renal clearance.</li>
          <li><strong>Urine Routine & Culture:</strong> Essential to identify and treat infections before passing endoscopes.</li>
        </ul>
      </>
    );
    procedureContent = (
      <>
        <p>
          Depending on the stone size and density, our urologists recommend the following minimally invasive surgical pathways:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Retrograde Intrarenal Surgery (RIRS):</strong> A flexible endoscope is guided through the urethra under ultrasound control, vaporizing renal calculus with laser energy.
          </li>
          <li>
            <strong>PCNL (Percutaneous Nephrolithotomy):</strong> An endoscopic keyhole access is made through the back to break and vacuum larger or staghorn kidney stones.
          </li>
          <li>
            <strong>ESWL (Extracorporeal Shockwave Lithotripsy):</strong> High-energy acoustic shockwaves fragment smaller stones without surgical penetration.
          </li>
        </ul>
      </>
    );
    recoveryContent = (
      <>
        <p>
          Post-operative recovery is swift. Most patients are discharged within 24 hours of RIRS or URSL procedures. A temporary Double-J (DJ) stent is kept in place to keep the ureter dilated and prevent blockages from passing dust.
        </p>
        <p>
          <strong>Recovery Guidelines:</strong> Patients are advised to drink 3.5 to 4 liters of filtered water daily and avoid strenuous heavy lifting for one week. The DJ stent is removed as an outpatient check within 10 to 14 days.
        </p>
      </>
    );
    costContent = (
      <>
        <p>
          The surgical cost of kidney stone removal in Gurgaon is determined by several clinical variables:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Type of access equipment utilized (disposable vs. reusable flexible ureteroscopes).</li>
          <li>Laser duration and energy settings required for stone fragmentation.</li>
          <li>Hospital stay duration and anesthetic clearances.</li>
          <li>Cashless pre-authorizations and insurance provider networks.</li>
        </ul>
      </>
    );
  } else if (item.parentTopic === "Prostate Hub") {
    overviewContent = (
      <>
        <p>
          {item.pageName} at Guruji Surgical Centre provides complete evaluation and therapy for benign prostatic hyperplasia (BPH) and prostatitis. The prostate gland commonly enlarges in men over 50, obstructing the bladder neck and causing lower urinary tract symptoms (LUTS).
        </p>
        <p>
          Our clinic offers advanced medical therapies and premium laser enucleation procedures (such as HoLEP and ThuLEP) to restore normal urine flow and improve patient quality of life.
        </p>
      </>
    );
    indicationsContent = (
      <>
        <p>
          Urgent urologist evaluation is recommended if you experience any of the following symptoms of prostate enlargement:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Nocturia:</strong> Frequent waking at night to urinate, disrupting sleep patterns.</li>
          <li><strong>Weak Stream:</strong> Urinary flow that is slow, hesitant, or interrupted.</li>
          <li><strong>Urinary Urgency & Hesitancy:</strong> Sudden strong urges to pass urine or difficulty initiating the stream.</li>
          <li><strong>Urinary Retention:</strong> Acute inability to empty the bladder, requiring urgent catheterization.</li>
        </ul>
      </>
    );
    diagnosisContent = (
      <>
        <p>
          To diagnose prostate conditions and rule out malignancies, we perform a structured diagnostic workup:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Uroflowmetry Test:</strong> Measures the speed and flow pattern of urine to quantify obstruction.</li>
          <li><strong>PSA Blood Test:</strong> Prostate-Specific Antigen check to screen for inflammatory or malignant prostate conditions.</li>
          <li><strong>Ultrasound KUB with PVR:</strong> Evaluates prostate size and post-void residual urine volume.</li>
          <li><strong>Digital Rectal Examination (DRE):</strong> Manual assessment of prostate size and contour.</li>
        </ul>
      </>
    );
    procedureContent = (
      <>
        <p>
          Surgical intervention is indicated when medical management fails. Our surgical options include:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>HoLEP Surgery:</strong> Holmium Laser Enucleation of the Prostate. The surgeon enucleates the obstructive prostate tissue using laser energy. Highly recommended for large prostate glands.
          </li>
          <li>
            <strong>TURP Surgery:</strong> Transurethral Resection of the Prostate. Traditional gold standard using bipolar energy loop to shave prostate tissue.
          </li>
          <li>
            <strong>ThuLEP Surgery:</strong> Thulium Laser Enucleation of the Prostate, providing high-precision tissue vaporization and blood loss control.
          </li>
        </ul>
      </>
    );
    recoveryContent = (
      <>
        <p>
          Recovery following laser prostate surgery is significantly faster than open methods. A urinary catheter is kept in place for 24-48 hours to allow the prostatic urethra to heal. Most patients are discharged once the catheter is removed and they pass urine comfortably.
        </p>
        <p>
          <strong>Post-Surgical Care:</strong> Avoid heavy lifting, constipation, or cycling for 4-6 weeks to prevent bleeding. Increased fluid intake is recommended to flush the bladder.
        </p>
      </>
    );
    costContent = (
      <>
        <p>
          The cost of laser prostate surgery in Gurugram varies depending on:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>The volume of the prostate gland (measured in grams) and laser duration.</li>
          <li>Choice of laser energy technology (Holmium vs. Thulium vs. standard resection).</li>
          <li>Standard hospitalization charges and catheterization consumables.</li>
          <li>TPA pre-authorization and cashless insurance clearances.</li>
        </ul>
      </>
    );
  } else if (item.parentTopic === "Men's Health Hub") {
    overviewContent = (
      <>
        <p>
          {item.pageName} at Guruji Surgical Centre provides private, respectful, and advanced clinical solutions for male infertility, erectile dysfunction, varicocele, and low sperm counts.
        </p>
        <p>
          We prioritize patient privacy and adhere to the highest scientific standards of andrology, avoiding generic cure promises. Our diagnostic protocols follow the World Health Organization (WHO) manual guidelines.
        </p>
      </>
    );
    indicationsContent = (
      <>
        <p>
          Men should schedule an andrological consultation upon experiencing any of the following clinical indicators:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Inability to Conceive:</strong> After 12 months of regular unprotected intercourse.</li>
          <li><strong>Testicular Heaviness:</strong> Dull ache or swelling in the scrotum (common in varicocele).</li>
          <li><strong>Sexual Health Changes:</strong> Persistent erectile dysfunction or premature ejaculation.</li>
          <li><strong>Testicular Pain:</strong> Chronic or acute testicular ache that does not subside.</li>
        </ul>
      </>
    );
    diagnosisContent = (
      <>
        <p>
          Male reproductive diagnostic checks include:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Semen Analysis:</strong> Checks sperm concentration, progressive motility, and morphology parameters under WHO guidelines.</li>
          <li><strong>Scrotal Doppler Ultrasound:</strong> Screens for testicular volumes and grade of varicocele.</li>
          <li><strong>Hormonal Panel:</strong> Blood assays measuring Testosterone, FSH, LH, and Prolactin.</li>
          <li><strong>Sperm DNA Fragmentation Index (DFI):</strong> Measures DNA damage within sperm.</li>
        </ul>
      </>
    );
    procedureContent = (
      <>
        <p>
          Treatment protocols range from hormonal stimulation to advanced microscopic interventions:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Microscopic Varicocelectomy:</strong> The gold standard surgical ligation of dilated scrotal veins under high-magnification microscope to improve sperm parameters.
          </li>
          <li>
            <strong>Micro-TESE:</strong> Microsurgical Testicular Sperm Extraction. Microdissection of testicular tubules to locate and retrieve sperm in patients with non-obstructive azoospermia.
          </li>
          <li>
            <strong>Penile Implant Surgery:</strong> Permanent surgical solution for patients with severe, treatment-resistant erectile dysfunction.
          </li>
        </ul>
      </>
    );
    recoveryContent = (
      <>
        <p>
          Recovery following microscopic andrology surgeries (such as varicocelectomy or Micro-TESE) requires rest and proper scrotal support. Most patients return to light desk work within 3-5 days. Heavy exercises, jogging, or sexual activity should be avoided for 3-4 weeks.
        </p>
      </>
    );
    costContent = (
      <>
        <p>
          Cost factors for male fertility and andrology surgeries include:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Microscope usage duration and surgeon specialization fees.</li>
          <li>Sperm preservation/freezing lab fees if retrieval is successful.</li>
          <li>Choice of penile prosthesis implants (inflatable vs. semi-rigid).</li>
        </ul>
      </>
    );
  } else if (item.parentTopic === "Diagnostics Hub") {
    overviewContent = (
      <>
        <p>
          {item.pageName} at Guruji Surgical Centre provides accurate, high-precision urological diagnostic checks. Comprehensive evaluations are essential to identify pathic causes before selecting surgical interventions.
        </p>
      </>
    );
    indicationsContent = (
      <>
        <p>
          Diagnostics tests are commonly indicated for patients experiencing lower urinary tract symptoms, hematuria, pelvic discomfort, or fertility concerns.
        </p>
      </>
    );
    diagnosisContent = (
      <>
        <p>
          The test is performed in a clean, clinical outpatient room by trained technicians using calibrated diagnostic systems.
        </p>
      </>
    );
    procedureContent = (
      <>
        <p>
          <strong>Diagnostic Procedure Steps:</strong> The patient is guided on pre-test preparation (e.g. drinking water for uroflowmetry or fasting for biopsies), after which the test is performed with maximum hygiene and safety protocols.
        </p>
      </>
    );
    recoveryContent = (
      <>
        <p>
          For non-invasive checks (uroflowmetry), there is zero recovery time. Invasive diagnostics (cystoscopy or prostate biopsy) may cause mild burning for 24-48 hours. Hydration is recommended to clear any tracking.
        </p>
      </>
    );
    costContent = (
      <>
        <p>
          Diagnostic check costs are standardized. Most tests are done on an outpatient basis and are billed directly.
        </p>
      </>
    );
  } else {
    // Other Urology pages fallback
    overviewContent = (
      <>
        <p>
          {item.pageName} at Guruji Surgical Centre offers premium clinical management for various general urology conditions, including phimosis, hydrocele, UTIs, and incontinence.
        </p>
      </>
    );
    indicationsContent = (
      <>
        <p>
          Evaluation is indicated for patients experiencing persistent pain, swelling, burning urination, or mechanical difficulty.
        </p>
      </>
    );
    diagnosisContent = (
      <>
        <p>
          Urologists use physical checks, urine culture tests, and scrotal or abdominal ultrasounds to confirm the diagnosis.
        </p>
      </>
    );
    procedureContent = (
      <>
        <p>
          Depending on condition grade, treatments range from targeted medical therapy (antibiotics for UTIs) to high-precision day-care surgeries (laser circumcision for phimosis, or hydrocelectomy for hydrocele).
        </p>
      </>
    );
    recoveryContent = (
      <>
        <p>
          Recovery guidelines depend on the procedure. Circumcision and hydrocele patients return to routine work within 3-5 days. Avoid heavy activities for 2 weeks.
        </p>
      </>
    );
    costContent = (
      <>
        <p>
          General urological procedures are cost-effective and supported by cashless pre-authorization channels.
        </p>
      </>
    );
  }

  // Dynamically extract all pages belonging to the same sub-category (parentTopic)
  const relatedTreatments = Object.keys(SEO_KEYWORD_MAP)
    .map((k) => SEO_KEYWORD_MAP[k])
    .filter((entry) => entry.parentTopic === item.parentTopic && entry.slug !== item.slug)
    .map((entry) => ({
      name: entry.pageName,
      href: entry.url
    }));

  const relatedArticles = item.relatedArticles.map((name) => {
    // Map to a blog slug placeholder
    const slugName = name.toLowerCase().replace(/ /g, "-");
    return {
      name: name,
      href: `/blog/${slugName}/`
    };
  });

  const breadcrumbs = [
    { name: item.parentTopic, href: "/" },
    { name: item.pageName, href: item.url }
  ];

  return (
    <>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      
      <ServicePageTemplate
        title={item.pageName}
        subtitle={item.subtitle}
        directAnswer={item.directAnswer}
        breadcrumbs={breadcrumbs}
        overview={overviewContent}
        indications={indicationsContent}
        diagnosis={diagnosisContent}
        procedureDescription={procedureContent}
        recovery={recoveryContent}
        costFactors={costContent}
        faqs={item.faqs || []}
        relatedTreatments={relatedTreatments}
        relatedArticles={relatedArticles}
        lastReviewed={item.researchDate}
        secondaryKeywords={item.secondaryKeywords || []}
        supportingKeywords={item.supportingKeywords || []}
        voiceSearch={item.voiceSearch || []}
        paaQuestions={item.paaQuestions || []}
        searchIntent={item.searchIntent}
        funnelStage={item.funnelStage}
      />
    </>
  );
}
export const dynamicParams = false;
export const revalidate = false;
export const dynamic = "force-static";
export const fetchCache = "only-cache";
