import { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  const domain = BUSINESS_INFO.domain;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin/",
          "/search/",
          "*?s=", // Disallow search queries
          "*?ref=" // Disallow referral parameters
        ]
      }
    ],
    sitemap: `${domain}/sitemap.xml`,
    host: domain
  };
}
