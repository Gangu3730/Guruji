# Site Architecture - Guruji Surgical Centre

This document details the folder structure and URL map of the Guruji Surgical Centre website.

## Directory Structure Overview
```
guruji-surgical-centre/
├── data/
│   └── seo-keyword-map.ts              # Global SEO keyword registry & mappings
├── seo/
│   ├── keyword-map.csv                 # CSV format of target keywords
│   ├── INTERNAL_LINK_MAP.md            # Map of internal linkages (clusters)
│   ├── CANNIBALISATION_REPORT.md       # Keyword cannibalisation audit
│   ├── SCHEMA_VALIDATION.md            # Schema structures and validity checklist
│   ├── INDEXATION_CHECKLIST.md         # Crawler audit rules
│   └── REDIRECT_MAP.md                 # 301 redirection maps
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Global theme structure (Outfit + Inter)
│   │   ├── page.tsx                    # Homepage (targeting: urologist in Gurgaon)
│   │   ├── about/page.tsx              # About Us
│   │   ├── our-doctors/page.tsx        # Verified Medical Team
│   │   ├── facilities/page.tsx         # Verified Medical Facilities & Technology
│   │   ├── book-appointment/page.tsx   # Appointment scheduling
│   │   ├── contact/page.tsx            # Contact details, interactive directions
│   │   ├── patient-information/page.tsx# Insurance & patient onboarding
│   │   ├── insurance-and-cashless-treatment/page.tsx # Cashless treatment
│   │   ├── second-opinion/page.tsx     # Medical Second Opinion booking
│   │   ├── online-consultation/page.tsx# Online / Remote consult gate
│   │   ├── frequently-asked-questions/page.tsx # Central FAQ page
│   │   ├── sitemap.ts                  # Dynamic XML Sitemap generator
│   │   ├── robots.ts                   # Robots.txt generator
│   │   │
│   │   │── [kidney-stone-pages]/
│   │   │   ├── kidney-stone-treatment-gurgaon/page.tsx
│   │   │   ├── rirs-surgery-gurgaon/page.tsx
│   │   │   ├── fans-rirs-surgery/page.tsx
│   │   │   ├── fluoroscopy-free-rirs/page.tsx
│   │   │   ├── laser-kidney-stone-treatment-gurgaon/page.tsx
│   │   │   ├── kidney-stone-surgery-cost-gurgaon/page.tsx
│   │   │   ├── pcnl-surgery-gurgaon/page.tsx
│   │   │   ├── mini-pcnl-surgery-gurgaon/page.tsx
│   │   │   ├── eswl-treatment-gurgaon/page.tsx
│   │   │   ├── ursl-surgery-gurgaon/page.tsx
│   │   │   ├── ureteroscopy-treatment-gurgaon/page.tsx
│   │   │   ├── staghorn-kidney-stone-treatment/page.tsx
│   │   │   ├── ureter-stone-treatment-gurgaon/page.tsx
│   │   │   └── bladder-stone-treatment-gurgaon/page.tsx
│   │   │
│   │   │── [prostate-pages]/
│   │   │   ├── prostate-enlargement-treatment-gurgaon/page.tsx
│   │   │   ├── holep-surgery-gurgaon/page.tsx
│   │   │   ├── holep-surgery-cost-gurgaon/page.tsx
│   │   │   ├── turp-surgery-gurgaon/page.tsx
│   │   │   ├── thulep-surgery-gurgaon/page.tsx
│   │   │   ├── prostatitis-treatment-gurgaon/page.tsx
│   │   │   ├── prostate-cancer-treatment-gurgaon/page.tsx
│   │   │   ├── robotic-prostate-surgery-gurgaon/page.tsx
│   │   │   └── prostate-screening-psa-test-gurgaon/page.tsx
│   │   │
│   │   │── [andrology-mens-health]/
│   │   │   ├── male-infertility-treatment-gurgaon/page.tsx
│   │   │   ├── andrologist-in-gurgaon/page.tsx
│   │   │   ├── varicocele-treatment-gurgaon/page.tsx
│   │   │   ├── azoospermia-treatment-gurgaon/page.tsx
│   │   │   ├── micro-tese-treatment-gurgaon/page.tsx
│   │   │   ├── erectile-dysfunction-treatment-gurgaon/page.tsx
│   │   │   ├── low-sperm-count-treatment/page.tsx
│   │   │   ├── male-infertility-tests/page.tsx
│   │   │   ├── penile-implant-surgery-gurgaon/page.tsx
│   │   │   ├── premature-ejaculation-treatment-gurgaon/page.tsx
│   │   │   ├── low-libido-treatment-in-men/page.tsx
│   │   │   └── testicular-pain-treatment-gurgaon/page.tsx
│   │   │
│   │   │── [other-urology]/
│   │   │   ├── phimosis-treatment-gurgaon/page.tsx
│   │   │   ├── circumcision-surgery-gurgaon/page.tsx
│   │   │   ├── hydrocele-treatment-gurgaon/page.tsx
│   │   │   ├── uti-treatment-gurgaon/page.tsx
│   │   │   ├── urinary-incontinence-treatment-gurgaon/page.tsx
│   │   │   ├── overactive-bladder-treatment/page.tsx
│   │   │   ├── blood-in-urine-causes-treatment/page.tsx
│   │   │   ├── painful-urination-treatment/page.tsx
│   │   │   └── urinary-retention-treatment/page.tsx
│   │   │
│   │   │── [diagnostics]/
│   │   │   ├── uroflowmetry-test-gurgaon/page.tsx
│   │   │   ├── cystoscopy-procedure-gurgaon/page.tsx
│   │   │   ├── semen-analysis-test-gurgaon/page.tsx
│   │   │   ├── prostate-biopsy-gurgaon/page.tsx
│   │   │   └── urodynamic-test-gurgaon/page.tsx
│   │   │
│   │   │── [legal]/
│   │   │   ├── privacy-policy/page.tsx
│   │   │   ├── terms-and-conditions/page.tsx
│   │   │   ├── medical-disclaimer/page.tsx
│   │   │   ├── editorial-policy/page.tsx
│   │   │   ├── medical-review-policy/page.tsx
│   │   │   ├── corrections-policy/page.tsx
│   │   │   ├── cookie-policy/page.tsx
│   │   │   └── accessibility/page.tsx
│   │   │
│   │   │── [blog]/
│   │   │   ├── page.tsx                # Blog Hub
│   │   │   ├── kidney-stones/page.tsx  # Category: Kidney Stones
│   │   │   ├── prostate-health/page.tsx# Category: Prostate Health
│   │   │   ├── male-infertility/page.tsx# Category: Male Infertility
│   │   │   ├── mens-health/page.tsx     # Category: Men's Health
│   │   │   ├── urinary-health/page.tsx  # Category: Urinary Health
│   │   │   ├── urology-tests/page.tsx   # Category: Urology Tests
│   │   │   └── [slug]/page.tsx          # Dynamic blog generator (50 articles)
│   │   │
│   │   └── html-sitemap/page.tsx       # User-facing index of pages
│   │
│   ├── components/
│   │   ├── Header.tsx                  # Premium header & mega-menu
│   │   ├── Footer.tsx                  # Trust-centric footer
│   │   ├── BottomNav.tsx               # Sticky mobile CTA bar
│   │   ├── ServicePageTemplate.tsx     # Dynamic rendering standard for service pages
│   │   ├── BlogArticleTemplate.tsx     # Standard template for educational blog posts
│   │   ├── AppointmentForm.tsx         # Secure appointment booking widget
│   │   ├── Logo.tsx                    # Rendered SVG branding logo
│   │   └── UI.tsx                      # Accordion, Button, and structural elements
│   │
│   └── lib/
│       ├── config.ts                   # Unified location, address, metadata
│       └── schema.ts                   # Dynamic JSON-LD structured schema engine
```
