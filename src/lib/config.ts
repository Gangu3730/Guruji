// Centralised configuration for Guruji Surgical Centre

export const BUSINESS_INFO = {
  name: "Guruji Surgical Centre",
  phone: "+91 92115 34400",
  phoneRaw: "+919211534400",
  whatsapp: "+91 92115 34400",
  whatsappUrl: "https://wa.me/919211534400?text=Hello%20Guruji%20Surgical%20Centre%2C%20I%20would%20like%20to%20book%20a%20urology%20consultation.%20Please%20share%20the%20available%20appointment%20slots.",
  email: "care@gurujisurgicalcentre.com",
  hours: "Open 24 hours",
  address: "Shiv Shakti Towers, Plot No. 22-L, Opposite Radha Krishan Mandir, Near Gurdwara Street, New Colony, Sector 7, Gurugram, Haryana 122001, India",
  city: "Gurugram (Gurgaon)",
  state: "Haryana",
  zip: "122001",
  country: "India",
  primaryLocation: "Gurugram, Haryana, India",
  landmarks: {
    opposite: "Radha Krishan Mandir",
    near: "Gurdwara Street",
    colony: "New Colony",
    sector: "Sector 7"
  },
  gps: {
    // Verified geocoding can be inserted here when available
    lat: "28.4682",
    lng: "77.0197"
  },
  domain: "https://gurujisurgicalcentre.com",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.511525615972!2d77.0182243!3d28.464137899999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19243609dc87%3A0x608e8507cdd22e2!2sGuruji%20Surgical%20Centre%20%7C%20Best%20Hospital%20In%20Gurugram!5e0!3m2!1sen!2sin!4v1785414562308!5m2!1sen!2sin",
  googleMapsDirections: "https://maps.google.com/?q=Guruji+Surgical+Centre+Sector+7+Gurugram"
};

export const SITE_METADATA = {
  defaultTitle: "Guruji Surgical Centre | Urology & Surgical Care in Gurgaon",
  defaultDescription: "Premium urology clinic in Sector 7 Gurugram. Open 24 hours. Specialized treatments for Kidney Stones (RIRS, PCNL), Prostate enlarged (HoLEP), and Men's Health.",
  siteUrl: BUSINESS_INFO.domain,
  ogImage: "/images/og-default.jpg",
  twitterHandle: "@GurujiSurgical"
};

export const NAVIGATION = {
  main: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about/" },
    {
      name: "Urology Services",
      href: "/kidney-stone-treatment-gurgaon/",
      children: [
        { name: "Kidney Stones Treatment", href: "/kidney-stone-treatment-gurgaon/" },
        { name: "RIRS Laser Surgery", href: "/rirs-surgery-gurgaon/" },
        { name: "URSL Laser Procedure", href: "/ursl-surgery-gurgaon/" },
        { name: "PCNL Keyhole Surgery", href: "/pcnl-surgery-gurgaon/" },
        { name: "ESWL Shockwave Therapy", href: "/eswl-treatment-gurgaon/" },
        { name: "Prostate Enlargement", href: "/prostate-enlargement-treatment-gurgaon/" },
        { name: "HoLEP Laser Surgery", href: "/holep-surgery-gurgaon/" },
        { name: "Male Infertility Care", href: "/male-infertility-treatment-gurgaon/" },
        { name: "Andrologist in Gurgaon", href: "/andrologist-in-gurgaon/" },
        { name: "Phimosis Treatment", href: "/phimosis-treatment-gurgaon/" },
        { name: "Circumcision Surgery", href: "/circumcision-surgery-gurgaon/" },
        { name: "Uroflowmetry Diagnostic", href: "/uroflowmetry-test-gurgaon/" },
        { name: "Kidney Function Test", href: "/kidney-function-test-gurgaon/" }
      ]
    },
    { name: "Blog", href: "/blog/" },
    { name: "FAQs", href: "/frequently-asked-questions/" },
    { name: "Location", href: "/urologist-gurgaon-location/" },
    { name: "Contact", href: "/contact/" }
  ],
  footer: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about/" },
    { name: "Our Doctors", href: "/our-doctors/" },
    { name: "Facilities", href: "/facilities/" },
    { name: "Patient Information", href: "/patient-information/" },
    { name: "Insurance & Cashless", href: "/insurance-and-cashless-treatment/" },
    { name: "Second Opinion", href: "/second-opinion/" },
    { name: "Online Consultation", href: "/online-consultation/" },
    { name: "Gurugram Location", href: "/urologist-gurgaon-location/" },
    { name: "HTML Sitemap", href: "/html-sitemap/" }
  ],
  legal: [
    { name: "Doctor HMC Verification", href: "/our-doctors/" },
    { name: "Cashless TPA Panels", href: "/insurance-and-cashless-treatment/" },
    { name: "Book Urology Appointment", href: "/book-appointment/" },
    { name: "Online Consultation OPD", href: "/online-consultation/" },
    { name: "Guruji Surgical GMB Profile", href: "https://www.google.com/maps?cid=6957582531644796386" },
    { name: "Medical Disclaimer", href: "/medical-disclaimer/" },
    { name: "Privacy & Terms Policies", href: "/privacy-policy/" }
  ]
};
