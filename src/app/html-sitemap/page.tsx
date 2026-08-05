import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/UI";
import { NAVIGATION } from "@/lib/config";
import { SEO_KEYWORD_MAP } from "@/../data/seo-keyword-map";
import { BLOGS_DATA } from "@/../data/blogs-data";

export const metadata = {
  title: "HTML Sitemap | Guruji Surgical Centre Gurgaon",
  description: "Browse the complete catalog of urology service pages, diagnostic tests, and blog articles at Guruji Surgical Centre."
};

export default function HtmlSitemapPage() {
  const serviceEntries = Object.values(SEO_KEYWORD_MAP);
  const blogEntries = Object.values(BLOGS_DATA);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Sitemap", href: "/html-sitemap/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
        HTML Sitemap
      </h1>
      <p className="text-sm md:text-base text-slate-655 mb-10 leading-relaxed">
        Quick links to browse all pages, diagnostics, procedures, and educational blogs on our website.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        
        {/* Core Pages */}
        <div className="flex flex-col gap-4">
          <h2 className="font-outfit text-lg font-bold text-slate-900 border-b border-slate-200 pb-2">
            Core Pages
          </h2>
          <ul className="space-y-2 text-sm text-sky-900 font-semibold">
            {NAVIGATION.footer.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="hover:underline">
                  {item.name}
                </Link>
              </li>
            ))}
            {NAVIGATION.legal.map((item) => (
              <li key={item.name} className="text-slate-500 font-medium">
                <Link href={item.href} className="hover:underline">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Urology & Diagnostic Services */}
        <div className="flex flex-col gap-4 md:col-span-2">
          <h2 className="font-outfit text-lg font-bold text-slate-900 border-b border-slate-200 pb-2">
            Urology Services & Diagnostic Checks
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-sky-900 font-medium">
            {serviceEntries.map((entry) => (
              <li key={entry.slug}>
                <Link href={entry.url} className="hover:underline">
                  {entry.pageName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Blog Articles Category Groups */}
      <div className="mt-12 pt-8 border-t border-slate-200">
        <h2 className="font-outfit text-lg font-bold text-slate-900 mb-4">
          Patient Education Articles (Blogs)
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2.5 text-xs text-sky-900 font-medium">
          {blogEntries.map((blog) => (
            <li key={blog.slug}>
              <Link href={`/blog/${blog.slug}/`} className="hover:underline text-slate-655 font-normal">
                {blog.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
export const dynamic = "force-static";
