import { BUSINESS_INFO } from "./config";

export const getClinicSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${BUSINESS_INFO.domain}/#clinic`,
    "name": BUSINESS_INFO.name,
    "url": BUSINESS_INFO.domain,
    "logo": `${BUSINESS_INFO.domain}/images/logo-meta.png`,
    "telephone": BUSINESS_INFO.phoneRaw,
    "email": BUSINESS_INFO.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Shiv Shakti Towers, Plot No. 22-L, Opposite Radha Krishan Mandir, Near Gurdwara Street, New Colony, Sector 7",
      "addressLocality": "Gurugram",
      "addressRegion": "Haryana",
      "postalCode": BUSINESS_INFO.zip,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": BUSINESS_INFO.gps.lat,
      "longitude": BUSINESS_INFO.gps.lng
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": BUSINESS_INFO.phoneRaw,
      "contactType": "customer service",
      "availableLanguage": ["English", "Hindi"]
    }
  };
};

export const getMedicalWebPageSchema = (url: string, name: string, description: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${BUSINESS_INFO.domain}${url}#webpage`,
    "url": `${BUSINESS_INFO.domain}${url}`,
    "name": name,
    "description": description,
    "provider": {
      "@id": `${BUSINESS_INFO.domain}/#clinic`
    },
    "medicalAudience": {
      "@type": "MedicalAudience",
      "audienceType": "Patient"
    }
  };
};

export const getBlogSchema = (url: string, title: string, description: string, publishDate: string, modifiedDate: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${BUSINESS_INFO.domain}${url}#blogposting`,
    "headline": title,
    "description": description,
    "datePublished": publishDate,
    "dateModified": modifiedDate,
    "mainEntityOfPage": `${BUSINESS_INFO.domain}${url}`,
    "author": {
      "@type": "Organization",
      "name": BUSINESS_INFO.name,
      "url": BUSINESS_INFO.domain
    },
    "publisher": {
      "@id": `${BUSINESS_INFO.domain}/#clinic`
    }
  };
};

export const getFaqSchema = (faqs: { question: string; answer: string }[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};
