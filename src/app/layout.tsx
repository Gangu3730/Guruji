import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import ClickTracker from "@/components/ClickTracker";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { SITE_METADATA } from "@/lib/config";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap"
});

export const metadata: Metadata = {
  title: SITE_METADATA.defaultTitle,
  description: SITE_METADATA.defaultDescription,
  metadataBase: new URL(SITE_METADATA.siteUrl),
  alternates: {
    canonical: "./"
  },
  openGraph: {
    title: SITE_METADATA.defaultTitle,
    description: SITE_METADATA.defaultDescription,
    url: SITE_METADATA.siteUrl,
    siteName: "Guruji Surgical Centre",
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.defaultTitle,
    description: SITE_METADATA.defaultDescription,
    creator: SITE_METADATA.twitterHandle
  },
  robots: {
    index: true,
    follow: true
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {})
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-RN0LTLEM1R";

  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 text-slate-800 flex flex-col antialiased selection:bg-sky-100 selection:text-sky-900 pb-16 md:pb-0">
        {/* Google Analytics GA4 Tag */}
        <GoogleAnalytics gaId={gaMeasurementId} />


        {/* Skip to Content accessibility link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-sky-900 text-white font-sans font-bold px-4 py-2 rounded-lg z-50 shadow-md"
        >
          Skip to main content
        </a>

        {/* Global Accessible Header */}
        <Header />

        {/* Main Content Area */}
        <main id="main-content" className="flex-grow focus:outline-none">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Sticky Mobile Nav Conversion Bar */}
        <BottomNav />

        {/* Auto Click Analytics Tracker */}
        <ClickTracker />
      </body>
    </html>
  );
}

