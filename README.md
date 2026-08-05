# Guruji Surgical Centre - Premium Urology Website

Production-ready, highly optimized Next.js App Router website for **Guruji Surgical Centre** located in Gurugram, Haryana, India.

## Technology Stack
- **Framework:** Next.js (latest stable version with App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (configured for Outpost & Inter typography)
- **Validation:** Zod (for lead verification forms)
- **Icons:** Lucide React (lightweight vectors)
- **SSG Compilation:** `generateStaticParams` used to compile all 51 service routes and 50 blog articles into static HTML at build time for extreme performance.

## Key Directories
- `/data/` - Global keyword registries (`seo-keyword-map.ts`) and article content collections.
- `/src/app/` - Layout structure, core static views, and dynamic parameters compiling SSG views.
- `/src/components/` - Header mega-menu, footer with disclaimer, mobile sticky navigation, and accessible forms.
- `/seo/` - Indexing checklist, cannibalisation audit, redirections registry, and validation scripts.

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Build production bundle (SSG compile):
   ```bash
   npm run build
   ```

## Audits & Verification Reports
Check root files (`PERFORMANCE_REPORT.md`, `ACCESSIBILITY_REPORT.md`, `QA_REPORT.md`) for detailed test metrics and compliance certifications.
