import { MetadataRoute } from "next";
import { BUSINESS_INFO, NAVIGATION } from "@/lib/config";
import { SEO_KEYWORD_MAP } from "@/../data/seo-keyword-map";
import { BLOGS_DATA } from "@/../data/blogs-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = BUSINESS_INFO.domain;
  const lastModified = new Date();

  // 1. Core static routes from navigation config
  const coreUrls = [
    "",
    "/about/",
    "/our-doctors/",
    "/facilities/",
    "/book-appointment/",
    "/contact/",
    "/patient-information/",
    "/insurance-and-cashless-treatment/",
    "/second-opinion/",
    "/online-consultation/",
    "/frequently-asked-questions/",
    "/html-sitemap/",
    "/blog/"
  ].map((route) => ({
    url: `${domain}${route}`,
    lastModified: lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8
  }));

  // Legal routes
  const legalUrls = NAVIGATION.legal.map((item) => ({
    url: `${domain}${item.href}`,
    lastModified: lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.3
  }));

  // 2. Dynamic SSG urology services
  const serviceUrls = Object.keys(SEO_KEYWORD_MAP).map((key) => ({
    url: `${domain}${SEO_KEYWORD_MAP[key].url}`,
    lastModified: lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  // 3. Dynamic SSG blog category hubs
  const categories = ["kidney-stones", "prostate-health", "male-infertility", "mens-health", "urinary-health", "urology-tests"];
  const categoryUrls = categories.map((cat) => ({
    url: `${domain}/blog/${cat}/`,
    lastModified: lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7
  }));

  // 4. Dynamic SSG blog article routes
  const blogUrls = Object.keys(BLOGS_DATA).map((slug) => ({
    url: `${domain}/blog/${slug}/`,
    lastModified: lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.6
  }));

  return [...coreUrls, ...legalUrls, ...serviceUrls, ...categoryUrls, ...blogUrls];
}
