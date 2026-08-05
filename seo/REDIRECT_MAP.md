# Redirection Map - 301 Rules

Records 301 redirection rules for pre-existing URLs or legacy sites mapping to the new structure.

## Legacy to New Silo Maps
These rules ensure traffic and PageRank redirect clean to the new URLs without generating 404 crawl errors:

| Legacy Source URL | Target Destination URL | Reason / Status |
|-------------------|-------------------------|-----------------|
| `/kidney-stone.html` | `/kidney-stone-treatment-gurgaon/` | Silhouette migration / 301 Active |
| `/rirs.html` | `/rirs-surgery-gurgaon/` | Procedure migration / 301 Active |
| `/pcnl.html` | `/pcnl-surgery-gurgaon/` | Procedure migration / 301 Active |
| `/bph.html` | `/prostate-enlargement-treatment-gurgaon/` | Silhouette migration / 301 Active |
| `/holep-surgery/` | `/holep-surgery-gurgaon/` | Silhouette migration / 301 Active |
| `/infertility-men/` | `/male-infertility-treatment-gurgaon/` | Andrology migration / 301 Active |
| `/about-us.html` | `/about/` | Core page normalization / 301 Active |
| `/contact-us/` | `/contact/` | Core page normalization / 301 Active |

---

## Technical Redirect Rules (Next.js config)
- **HTTP to HTTPS:** Enforced via infrastructure routing (Vercel/Node environment).
- **Non-WWW to WWW (or vice versa):** Enforced at DNS or routing level to prevent domain canonical dilution.
