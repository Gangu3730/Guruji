# Cannibalisation Audit Report

Ensures that every indexable route maps to a distinct search intent and unique primary keywords.

## 1. Silo Intent Target Audit

### Silo: Kidney Stones
- **Homepage (`/`):** Targets local general searches ("urologist in Gurgaon"). Does not target specific stone surgeries.
- **Stone Treatment Hub (`/kidney-stone-treatment-gurgaon/`):** Targets general stone removals ("kidney stone treatment in Gurgaon").
- **RIRS Procedure (`/rirs-surgery-gurgaon/`):** Owns queries for RIRS laser surgery ("RIRS surgery Gurgaon").
- **FANS-RIRS (`/fans-rirs-surgery/`):** Targets flexi-access queries ("FANS-RIRS surgery").
- **Fluoroscopy-free (`/fluoroscopy-free-rirs/`):** Owns zero-radiation searches.
- **Cost Page (`/kidney-stone-surgery-cost-gurgaon/`):** Exclusively targets transactional pricing queries.

### Silo: Prostate enlarged
- **Prostate Hub (`/prostate-enlargement-treatment-gurgaon/`):** Targets BPH general queries ("prostate enlargement treatment").
- **HoLEP Surgery (`/holep-surgery-gurgaon/`):** Targets laser enucleation queries.
- **HoLEP Cost (`/holep-surgery-cost-gurgaon/`):** Targets HoLEP pricing keywords.

### Silo: Men's Health & Andrology
- **Men's Health Hub (`/male-infertility-treatment-gurgaon/`):** Owns male infertility searches.
- **Andrologist Profile (`/andrologist-in-gurgaon/`):** Targets specialist intent ("andrologist in Gurgaon").

---

## 2. Intent Overlap Rules
- **No Duplicate Slugs:** Slugs are designed to prevent overlap. For example, `/rirs-surgery-gurgaon/` and `/rirs-surgery-cost-india/` target separate transactional and informational stages.
- **Canonicalization:** Staging domains, sub-queries, and referral arguments automatically map back to the primary canonical URL using Next.js alternates config.
