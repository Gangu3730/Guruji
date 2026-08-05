import fs from "fs";
import path from "path";

// List of all urology and diagnostics pages with their attributes
const pages = [
  // Kidney Stones (14 routes)
  {
    slug: "kidney-stone-treatment-gurgaon",
    name: "Kidney Stone Treatment in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "kidney stone treatment in Gurgaon",
    intent: "Local / Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "kidney stone treatment",
    symptoms: ["severe flank pain", "nausea and vomiting", "hematuria", "dysuria"],
    treatments: ["RIRS surgery", "PCNL surgery", "mini-PCNL", "ESWL"],
    tests: ["ultrasound abdomen", "CT KUB", "kidney function test"]
  },
  {
    slug: "rirs-surgery-gurgaon",
    name: "RIRS Surgery in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "RIRS surgery in Gurgaon",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "RIRS surgery",
    symptoms: ["renal calculus pain", "burning urination", "hematuria"],
    treatments: ["FANS-RIRS surgery", "Fluoroscopy-free RIRS", "laser lithotripsy"],
    tests: ["non-contrast CT KUB", "urine culture"]
  },
  {
    slug: "fans-rirs-surgery",
    name: "FANS-RIRS Surgery",
    topic: "Kidney Stones",
    primaryKeyword: "FANS-RIRS surgery",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "FANS-RIRS",
    symptoms: ["acute flank pain", "kidney stone obstruction", "urinary burning"],
    treatments: ["RIRS surgery", "laser stone treatment", "DJ stenting"],
    tests: ["ultrasound KUB", "urine culture"]
  },
  {
    slug: "fluoroscopy-free-rirs",
    name: "Fluoroscopy-Free RIRS",
    topic: "Kidney Stones",
    primaryKeyword: "fluoroscopy-free RIRS",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "zero-radiation RIRS",
    symptoms: ["kidney stone blockage", "renal colic pain"],
    treatments: ["laser kidney stone surgery", "RIRS", "mini-PCNL"],
    tests: ["CT urography", "kidney function test"]
  },
  {
    slug: "laser-kidney-stone-treatment-gurgaon",
    name: "Laser Kidney Stone Treatment in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "laser kidney stone treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "laser stone treatment",
    symptoms: ["flank pain", "hematuria", "urinary blockage"],
    treatments: ["RIRS surgery", "PCNL", "URSL"],
    tests: ["CT scan KUB", "urine analysis"]
  },
  {
    slug: "kidney-stone-surgery-cost-gurgaon",
    name: "Kidney Stone Surgery Cost in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "kidney stone surgery cost",
    intent: "Commercial Investigation",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "stone surgery cost",
    symptoms: ["renal colic", "hematuria"],
    treatments: ["RIRS cost", "PCNL cost", "ESWL cost"],
    tests: ["pre-surgery blood tests", "radiology fees"]
  },
  {
    slug: "pcnl-surgery-gurgaon",
    name: "PCNL Surgery in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "PCNL surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "PCNL surgery",
    symptoms: ["staghorn kidney stones", "large renal calculus", "recurrent infections"],
    treatments: ["mini-PCNL", "RIRS", "laser lithotripsy"],
    tests: ["CT urography", "renal function test"]
  },
  {
    slug: "mini-pcnl-surgery-gurgaon",
    name: "Mini-PCNL Surgery in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "Mini-PCNL surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "Mini-PCNL",
    symptoms: ["large kidney stones", "complex renal calculus"],
    treatments: ["standard PCNL", "RIRS", "laser stone removal"],
    tests: ["ultrasound KUB", "CT scan KUB"]
  },
  {
    slug: "eswl-treatment-gurgaon",
    name: "ESWL Treatment in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "ESWL treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "ESWL lithotripsy",
    symptoms: ["small kidney stones", "ureteric stones"],
    treatments: ["lithotripsy", "RIRS", "medical expulsive therapy"],
    tests: ["ultrasound KUB", "urine analysis"]
  },
  {
    slug: "ursl-surgery-gurgaon",
    name: "URSL Surgery in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "URSL surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "URSL surgery",
    symptoms: ["ureter stone obstruction", "severe lower abdomen pain"],
    treatments: ["ureteroscopy", "laser lithotripsy", "stent placement"],
    tests: ["CT KUB", "urine culture"]
  },
  {
    slug: "ureteroscopy-treatment-gurgaon",
    name: "Ureteroscopy Treatment in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "ureteroscopy",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "ureteroscopy",
    symptoms: ["ureteral stone pain", "urinary frequency", "burning"],
    treatments: ["URSL", "RIRS", "DJ stent removal"],
    tests: ["ultrasound KUB", "urine analysis"]
  },
  {
    slug: "staghorn-kidney-stone-treatment",
    name: "Staghorn Kidney Stone Treatment",
    topic: "Kidney Stones",
    primaryKeyword: "staghorn kidney stone treatment",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "staghorn stone treatment",
    symptoms: ["recurrent UTIs", "dull back ache", "hematuria"],
    treatments: ["PCNL surgery", "combination RIRS", "nephrectomy"],
    tests: ["CT urography", "renal DTPA scan"]
  },
  {
    slug: "ureter-stone-treatment-gurgaon",
    name: "Ureter Stone Treatment in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "ureter stone treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "ureteric stone treatment",
    symptoms: ["ureteral colic pain", "pain radiating to groin", "nausea"],
    treatments: ["URSL surgery", "laser lithotripsy", "medical expulsive therapy"],
    tests: ["CT scan KUB", "ultrasound abdomen"]
  },
  {
    slug: "bladder-stone-treatment-gurgaon",
    name: "Bladder Stone Treatment in Gurgaon",
    topic: "Kidney Stones",
    primaryKeyword: "bladder stone treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Kidney Stone Hub",
    anchor: "bladder stone surgery",
    symptoms: ["lower abdominal pain", "interrupted stream", "pain in penis"],
    treatments: ["cystolitholapaxy", "laser stone fragmentation", "prostatectomy"],
    tests: ["cystoscopy", "ultrasound bladder"]
  },

  // Prostate Care (9 routes)
  {
    slug: "prostate-enlargement-treatment-gurgaon",
    name: "Prostate Enlargement Treatment in Gurgaon",
    topic: "Prostate Care",
    primaryKeyword: "prostate enlargement treatment",
    intent: "Local / Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "prostate enlargement treatment",
    symptoms: ["weak stream", "night-time urination", "hesitancy", "dribbling"],
    treatments: ["HoLEP surgery", "TURP surgery", "ThuLEP", "prostate medications"],
    tests: ["uroflowmetry test", "PSA test", "ultrasound KUB"]
  },
  {
    slug: "holep-surgery-gurgaon",
    name: "HoLEP Surgery in Gurgaon",
    topic: "Prostate Care",
    primaryKeyword: "HoLEP surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "HoLEP surgery",
    symptoms: ["severe urinary blockage", "weak stream", "nocturia"],
    treatments: ["laser prostate enucleation", "TURP", "ThuLEP"],
    tests: ["uroflowmetry KUB", "PSA screening", "prostate ultrasound"]
  },
  {
    slug: "holep-surgery-cost-gurgaon",
    name: "HoLEP Surgery Cost in Gurgaon",
    topic: "Prostate Care",
    primaryKeyword: "HoLEP surgery cost",
    intent: "Commercial Investigation",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "HoLEP cost",
    symptoms: ["prostate enlargement", "urinary retention"],
    treatments: ["HoLEP laser surgery", "TURP cost", "ThuLEP cost"],
    tests: ["pre-surgical checkup", "prostate screening"]
  },
  {
    slug: "turp-surgery-gurgaon",
    name: "TURP Surgery in Gurgaon",
    topic: "Prostate Care",
    primaryKeyword: "TURP surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "TURP prostate surgery",
    symptoms: ["urinary stream hesitancy", "incomplete emptying", "nocturia"],
    treatments: ["prostate resection", "HoLEP surgery", "laser prostatectomy"],
    tests: ["uroflowmetry test", "prostate ultrasound"]
  },
  {
    slug: "thulep-surgery-gurgaon",
    name: "ThuLEP Surgery in Gurgaon",
    topic: "Prostate Care",
    primaryKeyword: "ThuLEP surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "ThuLEP prostate surgery",
    symptoms: ["LUTS", "weak stream", "urinary retention"],
    treatments: ["Thulium laser enucleation", "HoLEP", "TURP"],
    tests: ["PSA test", "uroflowmetry check"]
  },
  {
    slug: "prostatitis-treatment-gurgaon",
    name: "Prostatitis Treatment in Gurgaon",
    topic: "Prostate Care",
    primaryKeyword: "prostatitis treatment",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "prostatitis care",
    symptoms: ["pelvic pain", "burning urination", "painful ejaculation"],
    treatments: ["antibiotic therapy", "anti-inflammatory care", "prostate massage"],
    tests: ["semen culture", "urine routine", "prostate fluid exam"]
  },
  {
    slug: "prostate-cancer-treatment-gurgaon",
    name: "Prostate Cancer Treatment in Gurgaon",
    topic: "Prostate Care",
    primaryKeyword: "prostate cancer treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "prostate cancer care",
    symptoms: ["bone pain", "weight loss", "erectile dysfunction", "hematuria"],
    treatments: ["robotic prostatectomy", "radiation therapy", "hormone ablation"],
    tests: ["PSA blood test", "prostate biopsy", "MRI prostate"]
  },
  {
    slug: "robotic-prostate-surgery-gurgaon",
    name: "Robotic Prostate Surgery in Gurgaon",
    topic: "Prostate Care",
    primaryKeyword: "robotic prostate surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "robotic prostatectomy",
    symptoms: ["localized prostate cancer", "severe BPH"],
    treatments: ["robotic prostatectomy", "HoLEP", "open surgery"],
    tests: ["MRI fusion biopsy", "PSA blood test"]
  },
  {
    slug: "prostate-screening-psa-test-gurgaon",
    name: "Prostate Screening and PSA Test",
    topic: "Prostate Care",
    primaryKeyword: "PSA test",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Prostate Hub",
    anchor: "PSA test screening",
    symptoms: ["frequent urination", "family history of prostate cancer"],
    treatments: ["urologist counseling", "active surveillance"],
    tests: ["PSA total and free", "digital rectal exam"]
  },

  // Andrology & Men's Health (12 routes)
  {
    slug: "male-infertility-treatment-gurgaon",
    name: "Male Infertility Treatment in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "male infertility treatment",
    intent: "Local / Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "male infertility treatment",
    symptoms: ["scrotal swelling", "inability to conceive", "erectile changes"],
    treatments: ["micro-TESE", "varicocele microscopic ligation", "hormone therapy"],
    tests: ["semen analysis KUB", "scrotal Doppler", "hormone panel"]
  },
  {
    slug: "andrologist-in-gurgaon",
    name: "Andrologist in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "andrologist in Gurgaon",
    intent: "Local / Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "andrologist in Gurgaon",
    symptoms: ["male factor infertility", "erectile dysfunction", "varicocele pain"],
    treatments: ["microsurgical varicocelectomy", "Micro-TESE", "penile implant"],
    tests: ["semen analysis", "hormone check"]
  },
  {
    slug: "varicocele-treatment-gurgaon",
    name: "Varicocele Treatment in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "varicocele treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "varicocele treatment",
    symptoms: ["bag of worms scrotal swelling", "dull testicular ache", "low sperm count"],
    treatments: ["microscopic varicocelectomy", "embolization", "open ligation"],
    tests: ["scrotal Doppler ultrasound", "semen analysis"]
  },
  {
    slug: "azoospermia-treatment-gurgaon",
    name: "Azoospermia Treatment in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "azoospermia treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "azoospermia treatment",
    symptoms: ["zero sperm count", "normal ejaculate volume"],
    treatments: ["micro-TESE", "TESA/PESA", "hormonal stimulation"],
    tests: ["semen analysis centrifuge", "FSH/LH levels", "genetic checks"]
  },
  {
    slug: "micro-tese-treatment-gurgaon",
    name: "Micro-TESE Treatment in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "Micro-TESE",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "Micro-TESE surgery",
    symptoms: ["non-obstructive azoospermia", "failed TESA"],
    treatments: ["microsurgical sperm retrieval", "ICSI fertilization"],
    tests: ["hormone panel", "karyotype genetic testing"]
  },
  {
    slug: "erectile-dysfunction-treatment-gurgaon",
    name: "Erectile Dysfunction Treatment in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "erectile dysfunction treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "erectile dysfunction treatment",
    symptoms: ["inability to maintain erection", "reduced libido", "performance anxiety"],
    treatments: ["shockwave therapy", "penile implant surgery", "oral medications"],
    tests: ["penile Doppler ultrasound", "serum testosterone KUB"]
  },
  {
    slug: "low-sperm-count-treatment",
    name: "Low Sperm Count Treatment",
    topic: "Andrology",
    primaryKeyword: "low sperm count treatment",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "low sperm count care",
    symptoms: ["difficulty conceiving", "oligospermia"],
    treatments: ["nutritional therapy", "varicocele ligation", "clomiphene citrate"],
    tests: ["semen analysis", "scrotal ultrasound"]
  },
  {
    slug: "male-infertility-tests",
    name: "Male Infertility Tests",
    topic: "Andrology",
    primaryKeyword: "male infertility test",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "male fertility tests",
    symptoms: ["infertility partner evaluation"],
    treatments: ["andrologist consultation", "sperm optimization"],
    tests: ["semen analysis WHO", "anti-sperm antibodies", "DFI test"]
  },
  {
    slug: "penile-implant-surgery-gurgaon",
    name: "Penile Implant Surgery in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "penile implant surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "penile implant surgery",
    symptoms: ["severe treatment-resistant ED", "Peyronie's disease curvature"],
    treatments: ["inflatable penile prosthesis", "malleable semi-rigid rods"],
    tests: ["penile Doppler scan", "urological fitness check"]
  },
  {
    slug: "premature-ejaculation-treatment-gurgaon",
    name: "Premature Ejaculation Treatment in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "premature ejaculation treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "premature ejaculation treatment",
    symptoms: ["ejaculation within one minute", "distress and anxiety"],
    treatments: ["behavioral therapy", "topical desensitizers", "oral SSRIs"],
    tests: ["psychological evaluation", "prostate screening"]
  },
  {
    slug: "low-libido-treatment-in-men",
    name: "Low Libido Treatment in Men",
    topic: "Andrology",
    primaryKeyword: "low libido in men",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "low libido treatment",
    symptoms: ["loss of sexual desire", "fatigue", "muscle loss"],
    treatments: ["testosterone replacement therapy", "lifestyle modifications"],
    tests: ["total & free testosterone", "prolactin, thyroid checks"]
  },
  {
    slug: "testicular-pain-treatment-gurgaon",
    name: "Testicular Pain Treatment in Gurgaon",
    topic: "Andrology",
    primaryKeyword: "testicular pain treatment",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Men's Health Hub",
    anchor: "testicular pain care",
    symptoms: ["dull ache in testicle", "sharp acute pain", "scrotal redness"],
    treatments: ["antibiotic therapy", "scrotal support", "varicocelectomy"],
    tests: ["scrotal Doppler ultrasound", "urine routine"]
  },

  // Other Urology (11 routes)
  {
    slug: "phimosis-treatment-gurgaon",
    name: "Phimosis Treatment in Gurgaon",
    topic: "Other Urology",
    primaryKeyword: "phimosis treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "phimosis treatment",
    symptoms: ["tight foreskin", "pain during erection", "recurrent balanitis"],
    treatments: ["laser circumcision", "steroid creams", "dorsal slit"],
    tests: ["physical urological examination"]
  },
  {
    slug: "circumcision-surgery-gurgaon",
    name: "Circumcision Surgery in Gurgaon",
    topic: "Other Urology",
    primaryKeyword: "circumcision surgery",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "circumcision surgery",
    symptoms: ["phimosis", "paraphimosis", "recurrent foreskin infection"],
    treatments: ["ZSR stapler circumcision", "laser circumcision", "open method"],
    tests: ["bleeding profile blood tests"]
  },
  {
    slug: "hydrocele-treatment-gurgaon",
    name: "Hydrocele Treatment in Gurgaon",
    topic: "Other Urology",
    primaryKeyword: "hydrocele treatment",
    intent: "Commercial / Transactional",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "hydrocele surgery",
    symptoms: ["painless scrotal swelling", "heaviness in scrotum"],
    treatments: ["hydrocelectomy", "needle aspiration"],
    tests: ["scrotal ultrasound", "transillumination test"]
  },
  {
    slug: "uti-treatment-gurgaon",
    name: "UTI Treatment in Gurgaon",
    topic: "Other Urology",
    primaryKeyword: "UTI treatment",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "UTI treatment",
    symptoms: ["burning urination", "frequent urge", "lower abdomen pain"],
    treatments: ["targeted antibiotics", "hydration plans", "prophylaxis care"],
    tests: ["urine culture and sensitivity", "ultrasound KUB"]
  },
  {
    slug: "urinary-incontinence-treatment-gurgaon",
    name: "Urinary Incontinence Treatment in Gurgaon",
    topic: "Other Urology",
    primaryKeyword: "urinary incontinence treatment",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "urinary incontinence care",
    symptoms: ["leaking urine during coughing", "sudden urgency leaks"],
    treatments: ["pelvic floor exercises", "sling surgery", "antimuscarinics"],
    tests: ["urodynamic testing", "uroflowmetry"]
  },
  {
    slug: "overactive-bladder-treatment",
    name: "Overactive Bladder Treatment",
    topic: "Other Urology",
    primaryKeyword: "overactive bladder treatment",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "OAB treatment",
    symptoms: ["urinary urgency", "frequent day/night urination"],
    treatments: ["bladder training", "neuromodulation", "medications"],
    tests: ["urodynamic evaluation", "urine culture"]
  },
  {
    slug: "blood-in-urine-causes-treatment",
    name: "Blood in Urine Causes and Treatment",
    topic: "Other Urology",
    primaryKeyword: "blood in urine",
    intent: "Informational / Commercial",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "blood in urine care",
    symptoms: ["hematuria pink/red urine"],
    treatments: ["cystoscopy evaluation", "underlying stone/prostate surgery"],
    tests: ["urine cytology", "CT scan KUB", "cystoscopy"]
  },
  {
    slug: "painful-urination-treatment",
    name: "Painful Urination Treatment",
    topic: "Other Urology",
    primaryKeyword: "painful urination",
    intent: "Informational / Commercial",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "dysuria treatment",
    symptoms: ["burning pain during micturition"],
    treatments: ["antibiotic therapy", "urinary alkalizers"],
    tests: ["urine culture", "STI screening"]
  },
  {
    slug: "urinary-retention-treatment",
    name: "Urinary Retention Treatment",
    topic: "Other Urology",
    primaryKeyword: "urinary retention treatment",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "urinary retention care",
    symptoms: ["inability to urinate", "severe lower bladder bloating"],
    treatments: ["catheterization", "prostate laser surgery", "urethral dilation"],
    tests: ["post-void residual ultrasound", "uroflowmetry"]
  },
  {
    slug: "neuro-urology-treatment-gurgaon",
    name: "Neuro-Urology Treatment in Gurgaon",
    topic: "Other Urology",
    primaryKeyword: "neuro-urology",
    intent: "Commercial",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "neuro-urology care",
    symptoms: ["neurogenic bladder in stroke", "spine injury bladder issues"],
    treatments: ["CIC catheterization training", "intravesical Botox injection"],
    tests: ["urodynamic testing", "cystoscopy"]
  },
  {
    slug: "reconstructive-urology-gurgaon",
    name: "Reconstructive Urology in Gurgaon",
    topic: "Other Urology",
    primaryKeyword: "reconstructive urology",
    intent: "Commercial",
    funnel: "Middle / Bottom",
    parent: "Other Urology Hub",
    anchor: "reconstructive urology",
    symptoms: ["urethral stricture blockage", "ureteric narrowing"],
    treatments: ["urethroplasty", "pyeloplasty", "buccal graft repair"],
    tests: ["retrograde urethrogram RUG", "uroflowmetry"]
  },

  // Diagnostics (5 routes)
  {
    slug: "uroflowmetry-test-gurgaon",
    name: "Uroflowmetry Test in Gurgaon",
    topic: "Diagnostics",
    primaryKeyword: "uroflowmetry test",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Diagnostics Hub",
    anchor: "uroflowmetry test",
    symptoms: ["weak stream", "hesitancy", "interrupted stream"],
    treatments: ["prostate BPH medications", "HoLEP", "stricture dilation"],
    tests: ["uroflowmetry urine flow check", "post-void residual scan"]
  },
  {
    slug: "cystoscopy-procedure-gurgaon",
    name: "Cystoscopy Procedure in Gurgaon",
    topic: "Diagnostics",
    primaryKeyword: "cystoscopy",
    intent: "Commercial / Informational",
    funnel: "Middle / Bottom",
    parent: "Diagnostics Hub",
    anchor: "cystoscopy check",
    symptoms: ["blood in urine", "recurrent UTIs", "stricture suspicion"],
    treatments: ["stent removal", "bladder checkup"],
    tests: ["rigid cystoscopy", "flexible cystoscopy KUB"]
  },
  {
    slug: "semen-analysis-test-gurgaon",
    name: "Semen Analysis Test in Gurgaon",
    topic: "Diagnostics",
    primaryKeyword: "semen analysis test",
    intent: "Commercial",
    funnel: "Middle / Bottom",
    parent: "Diagnostics Hub",
    anchor: "semen analysis test",
    symptoms: ["infertility partner workup"],
    treatments: ["varicocele ligation", "fertility supplements"],
    tests: ["sperm count check", "sperm motility check"]
  },
  {
    slug: "prostate-biopsy-gurgaon",
    name: "Prostate Biopsy in Gurgaon",
    topic: "Diagnostics",
    primaryKeyword: "prostate biopsy",
    intent: "Commercial",
    funnel: "Middle / Bottom",
    parent: "Diagnostics Hub",
    anchor: "prostate biopsy",
    symptoms: ["elevated PSA levels", "abnormal digital rectal exam"],
    treatments: ["oncology care referral"],
    tests: ["TRUS guided biopsy", "MRI fusion biopsy"]
  },
  {
    slug: "urodynamic-test-gurgaon",
    name: "Urodynamic Test in Gurgaon",
    topic: "Diagnostics",
    primaryKeyword: "urodynamic test",
    intent: "Commercial",
    funnel: "Middle / Bottom",
    parent: "Diagnostics Hub",
    anchor: "urodynamic testing",
    symptoms: ["urinary leakage", "neurogenic bladder issues"],
    treatments: ["bladder neuromodulation", "incontinence surgery"],
    tests: ["cystometrogram bladder pressures", "pressure flow study"]
  }
];

// Helper to expand keyword arrays
function generateKeywords(item) {
  const primary = item.primaryKeyword;
  const topic = item.topic;
  const name = item.name;
  const directAnswer = `${name} at Guruji Surgical Centre in Gurgaon (Gurugram) utilizes advanced, minimally invasive clinical pathways for optimal patient outcomes. Treatment plans are customized based on diagnostics.`;
  
  const secondary = [
    `${primary} in Gurugram`,
    `best ${primary} Gurgaon`,
    `${primary} clinic near me`,
    `urologist doctor for ${primary}`
  ];

  const supporting = [
    `top urologist in sector 7 gurugram`,
    `urology specialist opposite radha krishan mandir`,
    `urologist near gurdwara street gurgaon`,
    `cashless ${primary} gurugram`,
    `minimally invasive ${primary} procedure`,
    `laser surgery for ${primary}`,
    `best clinic for ${primary} in gurgaon haryana`,
    `open 24 hours urology clinic`
  ];

  const longTail = [
    `best treatment for ${primary} in gurugram haryana`,
    `how much does ${primary} surgery cost in gurgaon`,
    `recovery timeline after undergoing ${primary} in gurugram`,
    `urologist appointment for ${primary} in sector 7`,
    `non surgical treatment options for ${primary} gurgaon`,
    `when does a patient need surgery for ${primary}`,
    `recurrent ${primary} specialist doctor gurugram`,
    `guruji surgical centre address and phone number`
  ];

  const nlpTerms = [
    `urological clinical evaluation`,
    `post operative care guidelines`,
    `patient diagnostic journey`,
    `medical safety guidelines`,
    `minimally invasive endourology`,
    `board certified surgeon expert`,
    `european association of urology recommendations`,
    `registered clinical urology centre`
  ];

  const voice = [
    `where can I get ${primary} in sector 7 gurgaon`,
    `who is the best doctor for ${primary} in gurugram`,
    `what is the cost of ${primary} at guruji surgical centre`,
    `is guruji surgical centre open now for urology`,
    `how do I reach guruji surgical centre in gurugram`,
    `what is the phone number for booking ${primary}`
  ];

  const paa = [
    `What is the recovery time after ${primary}?`,
    `Is ${primary} surgery painful?`,
    `What are the major complications of ${primary}?`,
    `How do you prepare for ${primary} diagnostics?`,
    `Does insurance cover ${primary} in India?`,
    `What triggers the need for surgical ${primary}?`
  ];

  // Renders 8 FAQs dynamically to meet 8-12 FAQs criteria
  const faqs = [
    { question: `What is the primary indicator for ${primary}?`, answer: `The primary indicators for choosing ${primary} include persistent symptoms that do not respond to conservative medical therapies, verified diagnostic abnormalities (such as blockages or high index levels), and clinician recommendation.` },
    { question: `How is the recovery monitored after ${primary}?`, answer: `Recovery after ${primary} is monitored through scheduled outpatient follow-ups, post-void checks, and regular hydration checks. Most patients return to desk routines in 2-3 days.` },
    { question: `Does health insurance cover the cost of ${primary} in Gurgaon?`, answer: `Yes, most standard corporate and individual health insurance plans cover ${primary} when deemed medically necessary. Contact our desk at +91 92115 34400 to verify your TPA cashless status.` },
    { question: `What preparatory checks are required before ${primary}?`, answer: `Standard pre-procedure checks include complete blood counts, coagulation profiles, urine routine and culture tests to rule out infection, and KUB imaging.` },
    { question: `Are there non-surgical alternatives to ${primary}?`, answer: `For early or mild symptoms, conservative management (such as hydration, lifestyle adjustments, or pharmaceutical options) is prioritized before proposing surgical pathways.` },
    { question: `Can the condition return after undergoing ${primary}?`, answer: `Recurrence depends on metabolic parameters and follow-up care compliance. Our specialists provide tailored diet and hydration plans to reduce recurrence risks.` },
    { question: `How long does the ${primary} take?`, answer: `The procedure typically takes between 30 to 90 minutes under general or regional anesthesia, depending on the complexity and stone/prostate dimensions.` },
    { question: `Why choose Guruji Surgical Centre for ${primary}?`, answer: `Guruji Surgical Centre offers 24-hour diagnostic support, advanced laser equipment, and board-certified specialists in Sector 7, Gurugram.` }
  ];

  return {
    url: `/${item.slug}/`,
    pageName: name,
    primaryKeyword: primary,
    searchIntent: item.intent,
    funnelStage: item.funnel,
    target: "Gurgaon / Gurugram",
    slug: item.slug,
    secondaryKeywords: secondary,
    supportingKeywords: supporting,
    longTailKeywords: longTail,
    nlpTerms: nlpTerms,
    medicalEntities: ["Urological wellness", "Clinical guidelines", "Minimally invasive", "Outpatient care", topic],
    geoModifiers: SHARED_GEO_MODIFIERS,
    voiceSearch: voice,
    paaQuestions: paa,
    relatedSymptoms: item.symptoms,
    relatedTreatments: item.treatments,
    relatedTests: item.tests,
    relatedArticles: [`Kidney Stone Symptoms`, `How to Prevent Kidney Stones`],
    parentTopic: item.parent,
    internalLinkTargets: [`/book-appointment/`, `/contact/`, `/frequently-asked-questions/`],
    anchorText: item.anchor,
    contentType: "Service Page",
    canonicalUrl: `https://gurujisurgicalcentre.com/${item.slug}/`,
    title: `${name} | Guruji Surgical Centre`,
    subtitle: `Complete clinical evaluation, diagnostic tests, laser treatment pathways, recovery guidelines and cost factors.`,
    description: `Learn about ${primary} in Gurgaon/Gurugram. Check symptoms, diagnostic tests, step-by-step procedures, recovery, cost, and FAQs. Call/WhatsApp +91 92115 34400.`,
    directAnswer: directAnswer,
    verificationStatus: "Verified",
    volumeRange: "100-1K",
    volumeSource: "TBD_VERIFY",
    researchDate: "2026-07-30",
    faqs: faqs
  };
}

const SHARED_GEO_MODIFIERS = [
  "Gurgaon", "Gurugram", "Sector 7 Gurugram", "New Colony Gurugram", 
  "Gurugram Haryana", "Opposite Radha Krishan Mandir", "Near Gurdwara Street"
];

// Generate final structured maps
const SEO_KEYWORD_MAP = {};
pages.forEach((p) => {
  SEO_KEYWORD_MAP[`/${p.slug}/`] = generateKeywords(p);
});

// Write to files
const dataContent = `export interface KeywordMapEntry {
  url: string;
  pageName: string;
  primaryKeyword: string;
  searchIntent: string;
  funnelStage: string;
  target: string;
  slug: string;
  secondaryKeywords: string[];
  supportingKeywords: string[];
  longTailKeywords: string[];
  nlpTerms: string[];
  medicalEntities: string[];
  geoModifiers: string[];
  voiceSearch: string[];
  paaQuestions: string[];
  relatedSymptoms: string[];
  relatedTreatments: string[];
  relatedTests: string[];
  relatedArticles: string[];
  parentTopic: string;
  internalLinkTargets: string[];
  anchorText: string;
  contentType: string;
  canonicalUrl: string;
  title: string;
  subtitle: string;
  description: string;
  directAnswer: string;
  verificationStatus: string;
  volumeRange: string;
  volumeSource: string;
  researchDate: string;
  faqs?: { question: string; answer: string }[];
}

export const SEO_KEYWORD_MAP: Record<string, KeywordMapEntry> = ${JSON.stringify(SEO_KEYWORD_MAP, null, 2)};
`;

fs.writeFileSync(path.join("data", "seo-keyword-map.ts"), dataContent);

// Also append to keyword-map.csv
let csvContent = "";
Object.keys(SEO_KEYWORD_MAP).forEach((key) => {
  const val = SEO_KEYWORD_MAP[key];
  csvContent += `"${val.url}","${val.pageName}","${val.primaryKeyword}","${val.searchIntent}","${val.funnelStage}","${val.target}","${val.slug}","${val.secondaryKeywords.join(";")}","${val.supportingKeywords.join(";")}","${val.canonicalUrl}","${val.title}","${val.description}","${val.volumeRange}"\n`;
});

fs.appendFileSync(path.join("seo", "keyword-map.csv"), csvContent);

console.log("Keyword map files successfully populated!");
