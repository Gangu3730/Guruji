import React from "react";
import { notFound } from "next/navigation";
import { BLOGS_DATA } from "@/../data/blogs-data";
import BlogArticleTemplate from "@/components/BlogArticleTemplate";
import { getBlogSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/UI";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { db } from "@/lib/db";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const CATEGORY_MAP: Record<string, string> = {
  "kidney-stones": "Kidney Stones",
  "prostate-health": "Prostate Health",
  "male-infertility": "Male Infertility",
  "mens-health": "Men's Health",
  "urinary-health": "Urinary Health",
  "urology-tests": "Urology Tests"
};

// SSG static param compiler for category hubs and static articles
export async function generateStaticParams() {
  const articleParams = Object.keys(BLOGS_DATA).map((slug) => ({
    slug: slug
  }));

  const categoryParams = Object.keys(CATEGORY_MAP).map((cat) => ({
    slug: cat
  }));

  return [...articleParams, ...categoryParams];
}

// Generate unique metadata per path (category or article)
export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const catName = CATEGORY_MAP[resolvedParams.slug];
  if (catName) {
    return {
      title: `${catName} Articles | Guruji Surgical Centre`,
      description: `Read patient guides and medical reviews regarding ${catName} urology care in Gurgaon.`
    };
  }

  let article = BLOGS_DATA[resolvedParams.slug];
  if (!article) {
    const dynamicBlogs = await db.getBlogs();
    const match = dynamicBlogs.find(b => b.slug === resolvedParams.slug);
    if (match) {
      article = {
        title: match.title,
        directAnswer: match.description || match.subtitle || "Patient education guide."
      } as any;
    }
  }

  if (article) {
    return {
      title: `${article.title} | Guruji Surgical Centre`,
      description: article.directAnswer,
      alternates: {
        canonical: `https://gurujisurgicalcentre.com/blog/${resolvedParams.slug}/`
      },
      openGraph: {
        title: article.title,
        description: article.directAnswer,
        url: `https://gurujisurgicalcentre.com/blog/${resolvedParams.slug}/`,
        type: "article"
      }
    };
  }

  return {};
}

export default async function BlogRouteDispatcher({ params }: PageProps) {
  const resolvedParams = await params;
  const catName = CATEGORY_MAP[resolvedParams.slug];

  // Case A: Render Category Hub
  if (catName) {
    const filteredArticles = Object.values(BLOGS_DATA).filter((art) =>
      art.category.href.includes(`/${resolvedParams.slug}/`)
    );

    return (
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
        <Breadcrumbs
          items={[
            { name: "Blog", href: "/blog/" },
            { name: catName, href: `/blog/${resolvedParams.slug}/` }
          ]}
        />

        <h1 className="font-outfit text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
          {catName} Articles
        </h1>
        <p className="text-base text-slate-655 mb-10 leading-relaxed max-w-2xl">
          Educational guides, clinical guidelines reviews, symptoms profiles, and recovery checklists for {catName.toLowerCase()}.
        </p>

        {filteredArticles.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500 font-sans">
            No articles published in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((art) => (
              <div
                key={art.slug}
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <h2 className="font-outfit text-base md:text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {art.title}
                  </h2>
                  <p className="text-xs md:text-sm text-slate-555 leading-relaxed line-clamp-2">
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
        )}
      </article>
    );
  }

  // Case B: Render Blog Article (Static or Dynamic)
  let article = BLOGS_DATA[resolvedParams.slug];
  if (!article) {
    const dynamicBlogs = await db.getBlogs();
    const dynamicBlog = dynamicBlogs.find(b => b.slug === resolvedParams.slug);
    if (dynamicBlog) {
      article = {
        slug: dynamicBlog.slug,
        title: dynamicBlog.title,
        directAnswer: dynamicBlog.description || dynamicBlog.subtitle || "Dynamic Patient education guide.",
        category: { name: "Patient Education Guide", href: "/blog/" },
        breadcrumbs: [
          { name: "Blog", href: "/blog/" },
          { name: dynamicBlog.title, href: `/blog/${dynamicBlog.slug}/` }
        ],
        keyTakeaways: ["Professional urology educational review.", "Clinical guidance provided by Guruji Surgical Centre."],
        tableOfContents: [],
        contentHtml: `<p>${dynamicBlog.content.replace(/\n/g, "<br/>")}</p>`,
        faqs: [],
        references: [{ citation: "Guruji Surgical Centre Internal Medical Review" }],
        serviceCtaLink: "/book-appointment/",
        serviceCtaLabel: "Book Urology Appointment"
      };
    }
  }

  if (!article) {
    notFound();
  }

  const blogSchema = getBlogSchema(
    `/blog/${resolvedParams.slug}/`,
    article.title,
    article.directAnswer,
    "2026-07-30T02:00:00Z",
    "2026-07-30T02:00:00Z"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <BlogArticleTemplate
        title={article.title}
        category={article.category}
        breadcrumbs={article.breadcrumbs}
        keyTakeaways={article.keyTakeaways}
        directAnswer={article.directAnswer}
        tableOfContents={article.tableOfContents}
        contentHtml={<div dangerouslySetInnerHTML={{ __html: article.contentHtml }} />}
        faqs={article.faqs}
        references={article.references}
        serviceCtaLink={article.serviceCtaLink}
        serviceCtaLabel={article.serviceCtaLabel}
      />
    </>
  );
}

export const dynamicParams = true;
export const revalidate = 10;
