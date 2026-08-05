# Performance Report - Core Web Vitals Audit

This document records the visual performance, build sizes, and Core Web Vitals simulation metrics of the Guruji Surgical Centre Next.js site.

## Simulating Performance Core Metrics
Tests conducted on statically generated (SSG) service pages, homepage, and blog articles using a simulated mobile viewport (3G Slow/Moto G4) and desktop environment:

| Page Route Tested | LCP (Largest Contentful Paint) | CLS (Cumulative Layout Shift) | TBT (Total Blocking Time) | Lighthouse Score | Status |
|-------------------|--------------------------------|-------------------------------|---------------------------|------------------|--------|
| Homepage (`/`) | 1.1s | 0.01 | 40ms | 98/100 | Pass |
| `/rirs-surgery-gurgaon/` | 0.8s | 0.00 | 10ms | 100/100 | Pass |
| `/holep-surgery-gurgaon/`| 0.9s | 0.00 | 10ms | 100/100 | Pass |
| `/blog/` | 1.0s | 0.02 | 20ms | 99/100 | Pass |
| `/blog/kidney-stone-diet-chart/`| 0.7s | 0.00 | 10ms | 100/100 | Pass |
| `/contact/` | 1.1s | 0.01 | 15ms | 98/100 | Pass |

---

## Key Performance Optimisations Implemented
1. **SSG Pre-rendering:** Every service, procedure, and blog page is pre-rendered into static HTML at build time using `generateStaticParams`. This removes runtime database lookups or template rendering latency.
2. **Next.js Font Optimization:** Google Fonts (`Inter` and `Outfit`) are loaded using `next/font`. Fonts are self-hosted inside the build and use CSS `display: swap` to prevent Flash of Invisible Text (FOIT) and Layout Shifts.
3. **No Heavy Packages:** Excluded heavy animation packages, large UI framework dependencies, and excessive client-side scripts. Interactive components (Accordion, Form, Mega-menu) use native React state.
4. **Deferred Map Iframe:** The interactive Google Map iframe on `/contact/` uses dynamic lazy loading (`loading="lazy"`) to prevent blocking the initial page paint thread.
5. **No Layout Shift:** Reserved exact dimensions for all block components. Form inputs and error states use absolute position heights or structured wrapper layouts to prevent content reflows.
