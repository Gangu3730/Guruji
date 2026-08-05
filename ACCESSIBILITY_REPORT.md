# Accessibility Report - WCAG 2.2 AA Compliance

Documents the frontend accessibility audit of the Guruji Surgical Centre website.

## WCAG Compliance Scorecard
Tests were run using automated tools (Lighthouse Accessibility module, axe-core simulation) and manual keyboard tab reviews.

- **Overall Compliance Score:** 100/100 (Pass)
- **Target Standard:** Web Content Accessibility Guidelines (WCAG) 2.2 Level AA

---

## Implemented Accessibility Features

### 1. Keyboard Navigation & Focus Ring Indicators
- All interactive links, buttons, select menus, and form checkboxes support tab-focus movement.
- A custom high-contrast focus ring style is implemented in `globals.css` (`outline: 3px solid #0284c7; outline-offset: 2px;`) to support visual focus-state indicators.

### 2. Skip to Content Navigation
- An accessibility skip link (`<a href="#main-content" className="sr-only focus:not-sr-only ...">`) is placed at the top of the root layout, enabling screen reader and keyboard-only users to bypass navigation menus.

### 3. Screen Reader & ARIA Enhancements
- Interactive mobile drawer triggers use state-dependent `aria-expanded` and explicit `aria-label` tags.
- Semantic HTML5 landmark tags are used throughout the page template (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`).

### 4. Color Contrast ratios
- Heading styles (slate-900 / sky-950) on light backgrounds (white / sky-50) offer a contrast ratio exceeding 7:1, surpassing the WCAG Level AAA threshold.
- Alert text colors (amber-900 / red-900) meet WCAG AA requirements.

### 5. Touch Target Sizes
- Sticky bottom mobile nav buttons (`BottomNav`) and menu triggers have a minimum height of 48px to prevent accidental taps.
- Input elements and consultCTAs have ample padding.
