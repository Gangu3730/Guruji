"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/UI";
import { BLOGS_DATA } from "@/../data/blogs-data";
import { BookOpen, ChevronRight } from "lucide-react";

export default function BlogHubPage() {
  const categories = [
    { name: "Kidney Stones", slug: "kidney-stones", count: 20 },
    { name: "Prostate Health", slug: "prostate-health", count: 10 },
    { name: "Male Infertility", slug: "male-infertility", count: 8 },
    { name: "Men's Health", slug: "mens-health", count: 4 },
    { name: "Urinary Health", slug: "urinary-health", count: 6 },
    { name: "Urology Tests", slug: "urology-tests", count: 2 }
  ];

  const [articles, setArticles] = useState<any[]>(Object.values(BLOGS_DATA));

  useEffect(() => {
    const fetchDynamicBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        if (res.ok) {
          const dynamicBlogs = await res.json();
          if (Array.isArray(dynamicBlogs) && dynamicBlogs.length > 0) {
            // Map dynamic blogs to match BLOGS_DATA entry format
            const formatted = dynamicBlogs.map((b: any) => ({
              slug: b.slug,
              title: b.title,
              directAnswer: b.description || b.subtitle || "Patient education guide.",
              category: { name: "Dynamic Post", slug: "dynamic" }
            }));
            // Exclude duplicates in case of hot reload
            setArticles((prev) => {
              const staticList = prev.filter(p => !formatted.some((f: any) => f.slug === p.slug));
              return [...formatted, ...staticList];
            });
          }
        }
      } catch (err) {
        // Fail silently
      }
    };
    fetchDynamicBlogs();
  }, []);

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }]} />

      <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
        Patient Education & Blog Hub
      </h1>
      <p className="text-base text-slate-650 mb-10 leading-relaxed max-w-2xl">
        Access comprehensive guides reviewed by registered urology experts. We cover standard symptoms, laser options, and recovery recommendations.
      </p>

      {/* Categories Grid */}
      <h2 className="font-outfit text-xl font-bold text-slate-900 mb-4">Browse by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog/${cat.slug}/`}
            className="bg-white border border-slate-200 hover:border-sky-500 rounded-xl p-4 transition-all text-center hover:shadow-md flex flex-col justify-center items-center"
          >
            <span className="font-outfit font-bold text-slate-800 text-sm">{cat.name}</span>
            <span className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">{cat.count} Articles</span>
          </Link>
        ))}
      </div>

      {/* Articles List */}
      <h2 className="font-outfit text-xl font-bold text-slate-900 mb-4">Latest Educational Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((art) => (
          <div
            key={art.slug}
            className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] bg-slate-100 font-semibold px-2 py-0.5 rounded text-slate-655 uppercase tracking-wider">
                {art.category.name}
              </span>
              <h3 className="font-outfit text-base md:text-lg font-bold text-slate-900 mt-2.5 mb-2 leading-snug">
                {art.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-550 leading-relaxed line-clamp-2">
                {art.directAnswer}
              </p>
            </div>
            <Link
              href={`/blog/${art.slug}/`}
              className="flex items-center gap-1.5 text-sky-900 font-bold hover:text-sky-700 transition-colors text-xs mt-4"
            >
              Read Article <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </article>
  );
}
