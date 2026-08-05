# Schema Validation Checklist

Documents compliance and structured markup checkouts.

## 1. Structured Data Inventory by Page Type
Every indexable route has JSON-LD schemas generated from centralized configuration files:

- **Homepage (`/`):** Organization + MedicalClinic + WebSite + WebPage
- **Service Pages:** MedicalWebPage + Service + BreadcrumbList + FAQPage (where FAQs are visible)
- **Blog Articles:** BlogPosting + MedicalWebPage + BreadcrumbList
- **Legal & Legal Pages:** WebPage + BreadcrumbList

---

## 2. Validation Checkpoints

1. **Verify @id stability:** The MedicalClinic schema uses the stable identifier `${BUSINESS_INFO.domain}/#clinic` to establish relationships between procedures and the physical clinic.
2. **Synchronized FAQs:** FAQPage markup matches the exact visible text of the questions and answers within the `FAQAccordion` component.
3. **No Hidden Markup:** All schema tags represent details visible on the viewport to avoid search engines policy penalties.
4. **No Fake Ratings:** Aggregate ratings and review stars are excluded to comply with local medical ethics.
