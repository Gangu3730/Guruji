"use client";

import React, { useState, useEffect } from "react";
import { 
  Users, BookOpen, BarChart3, Database, ShieldAlert, 
  CheckCircle2, PlusCircle, AlertCircle, RefreshCw, LogOut, Lock 
} from "lucide-react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<"leads" | "blog" | "analytics" | "setup">("leads");

  // Data states
  const [leads, setLeads] = useState<any[]>([]);
  const [clicks, setClicks] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Blog Form state
  const [blogTitle, setBlogTitle] = useState("");
  const [blogSubtitle, setBlogSubtitle] = useState("");
  const [blogDesc, setBlogDesc] = useState("");
  const [blogSlug, setBlogSlug] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogStatus, setBlogStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [blogError, setBlogError] = useState("");

  // Load dashboard logs
  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [leadsRes, clicksRes, blogsRes] = await Promise.all([
        fetch("/api/leads"),
        fetch("/api/analytics"),
        fetch("/api/blogs")
      ]);

      if (leadsRes.ok) setLeads(await leadsRes.json());
      if (clicksRes.ok) setClicks(await clicksRes.json());
      if (blogsRes.ok) setBlogs(await blogsRes.json());
    } catch (err) {
      console.error("Error fetching dashboard parameters:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setIsAuthLoading(true);

    try {
      if (!otpSent) {
        // Phase 1: Verify Password and Request OTP
        const res = await fetch("/api/admin/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password, phase: "request_otp" })
        });

        if (res.ok) {
          setOtpSent(true);
          setAuthError("");
        } else {
          const data = await res.json().catch(() => ({}));
          setAuthError(data.error || "Incorrect administrator passcode. Please try again.");
        }
      } else {
        // Phase 2: Verify OTP Verification Code
        const res = await fetch("/api/admin/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password, otp: otpCode, phase: "verify_otp" })
        });

        if (res.ok) {
          setIsAuthenticated(true);
          setAuthError("");
        } else {
          const data = await res.json().catch(() => ({}));
          setAuthError(data.error || "Invalid or expired verification code.");
        }
      }
    } catch (err) {
      setAuthError("Authentication network failure. Please try again.");
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handlePublishBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setBlogStatus("sending");
    setBlogError("");

    if (!blogTitle.trim() || !blogSlug.trim() || !blogContent.trim()) {
      setBlogError("Title, Slug, and content body are required.");
      setBlogStatus("error");
      return;
    }

    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: blogTitle,
          subtitle: blogSubtitle,
          description: blogDesc,
          slug: blogSlug,
          content: blogContent,
          author: "Dr. Yogesh Taneja"
        })
      });

      if (res.ok) {
        setBlogStatus("success");
        setBlogTitle("");
        setBlogSubtitle("");
        setBlogDesc("");
        setBlogSlug("");
        setBlogContent("");
        loadDashboardData(); // Refresh logs
      } else {
        const data = await res.json().catch(() => ({}));
        setBlogError(data.error || "Failed to publish blog post.");
        setBlogStatus("error");
      }
    } catch (err) {
      setBlogError("Network error. Please try again.");
      setBlogStatus("error");
    }
  };

  // Generate slug automatically on title change
  const handleTitleChange = (val: string) => {
    setBlogTitle(val);
    const generated = val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
    setBlogSlug(generated);
  };

  // Login Gate View
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans text-white">
        <form onSubmit={handleLogin} className="bg-slate-850 border border-slate-800 rounded-3xl p-6 md:p-8 max-w-sm w-full shadow-2xl flex flex-col gap-5 text-center">
          <div className="mx-auto w-12 h-12 bg-sky-950 rounded-full flex items-center justify-center border border-sky-850">
            <Lock className="w-5 h-5 text-sky-400" />
          </div>
          <div>
            <h1 className="font-outfit text-xl font-bold">Admin Portal</h1>
            <p className="text-xs text-slate-400 mt-1">
              {!otpSent 
                ? "Please enter passcode to access leads and analytics database." 
                : "A security verification code (OTP) has been sent to your email."}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {!otpSent ? (
              <input
                type="password"
                placeholder="Passcode (Default: admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-750 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 text-center font-bold text-sky-400 placeholder:text-slate-600"
                autoFocus
                disabled={isAuthLoading}
              />
            ) : (
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-Digit OTP Code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 text-center font-mono font-bold text-2xl text-sky-400 placeholder:text-slate-700 tracking-widest"
                  autoFocus
                  disabled={isAuthLoading}
                />
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-[10px] text-slate-400 hover:text-white underline font-semibold text-left cursor-pointer"
                  disabled={isAuthLoading}
                >
                  Change passcode / Start over
                </button>
              </div>
            )}
            
            {authError && (
              <span className="text-[11px] text-rose-400 font-semibold">{authError}</span>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-sky-600 hover:bg-sky-505 text-white font-bold py-3 rounded-xl transition-all shadow text-sm cursor-pointer disabled:opacity-50"
            disabled={isAuthLoading}
          >
            {isAuthLoading ? "Verifying..." : !otpSent ? "Send OTP Code" : "Verify Code & Login"}
          </button>
        </form>
      </div>
    );
  }

  // Calculate summary metrics
  const uniquePages = Array.from(new Set(clicks.map(c => c.pathname))).length;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-12">
      {/* Header bar */}
      <header className="bg-slate-900 text-white py-4 px-6 md:px-8 shadow">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Database className="w-6 h-6 text-sky-400" />
            <h1 className="font-outfit text-lg md:text-xl font-bold tracking-tight">
              Guruji Surgical - Admin Control Panel
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={loadDashboardData}
              disabled={isLoading}
              className="p-2 bg-slate-800 hover:bg-slate-750 rounded-lg text-slate-300 border border-slate-700 cursor-pointer disabled:opacity-50"
              title="Refresh logs"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-sky-50 rounded-xl text-sky-600 border border-sky-100">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-slate-400 text-xs font-bold uppercase tracking-wider">Patient Leads</span>
              <strong className="text-2xl font-bold text-slate-900">{leads.length}</strong>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 border border-emerald-100">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-slate-400 text-xs font-bold uppercase tracking-wider">Dynamic Blogs</span>
              <strong className="text-2xl font-bold text-slate-900">{blogs.length}</strong>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-amber-50 rounded-xl text-amber-600 border border-amber-100">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-slate-400 text-xs font-bold uppercase tracking-wider">Total Click Events</span>
              <strong className="text-2xl font-bold text-slate-900">{clicks.length}</strong>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-sky-50 rounded-xl text-sky-655 border border-sky-100">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-slate-400 text-xs font-bold uppercase tracking-wider">Tracked Pages</span>
              <strong className="text-2xl font-bold text-slate-900">{uniquePages}</strong>
            </div>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-slate-200 mb-6 gap-2">
          {[
            { id: "leads", label: "Patient Leads Logs", icon: Users },
            { id: "blog", label: "Publish Blog Post", icon: PlusCircle },
            { id: "analytics", label: "Click Analytics", icon: BarChart3 },
            { id: "setup", label: "Google Sheets Setup", icon: Database }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-2.5 font-sans font-semibold text-sm border-b-2 transition-all cursor-pointer ${
                  active 
                    ? "border-sky-600 text-sky-900 bg-sky-50/50 rounded-t-lg" 
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        
        {/* Panel 1: Leads */}
        {activeTab === "leads" && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm overflow-hidden">
            <h3 className="font-outfit font-bold text-lg text-slate-900 mb-4">Patient Form Enquiries</h3>
            {leads.length === 0 ? (
              <div className="p-8 text-center text-slate-500 font-sans">
                No patient leads captured yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm font-sans">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider text-xs">
                      <th className="p-3">Patient Name</th>
                      <th className="p-3">Phone Number</th>
                      <th className="p-3">Submission Date</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, idx) => (
                      <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="p-3 font-semibold text-slate-900">{lead.name}</td>
                        <td className="p-3 font-bold text-sky-900">
                          <a href={`tel:${lead.phone}`} className="hover:underline">{lead.phone}</a>
                        </td>
                        <td className="p-3 text-slate-555">{lead.date}</td>
                        <td className="p-3">
                          <span className={`inline-block px-2.5 py-0.5 text-xs font-bold rounded-md ${
                            lead.status === "Pending" ? "bg-amber-50 text-amber-800 border border-amber-100" : "bg-emerald-50 text-emerald-800 border border-emerald-100"
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Panel 2: Blog Publisher */}
        {activeTab === "blog" && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="font-outfit font-bold text-lg text-slate-900">Publish Urology Blog Article</h3>
              <p className="text-xs text-slate-500 mt-0.5">Write and instantly launch a dynamic SEO patient education post.</p>
            </div>

            {blogStatus === "success" && (
              <div className="mb-6 bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-emerald-850 text-sm flex items-start gap-2.5 font-sans">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <strong>Blog Published Successfully!</strong>
                  <p className="text-xs text-emerald-700 mt-0.5">The article is now live in the Blog directory and ready for search indexing.</p>
                </div>
              </div>
            )}

            <form onSubmit={handlePublishBlog} className="flex flex-col gap-4 font-sans">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Article Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Laser Circumcision Benefits & Recovery"
                    value={blogTitle}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white text-slate-950 font-medium"
                    disabled={blogStatus === "sending"}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">SEO URL Slug (Autogenerated)</label>
                  <input
                    type="text"
                    placeholder="laser-circumcision-benefits"
                    value={blogSlug}
                    onChange={(e) => setBlogSlug(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white text-slate-950 font-semibold"
                    disabled={blogStatus === "sending"}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Subtitle / Tagline</label>
                  <input
                    type="text"
                    placeholder="e.g. Painless surgical recovery guide"
                    value={blogSubtitle}
                    onChange={(e) => setBlogSubtitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white text-slate-950"
                    disabled={blogStatus === "sending"}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Short Description (Meta Description)</label>
                  <input
                    type="text"
                    placeholder="Medical review of laser circumcision surgery in Gurugram..."
                    value={blogDesc}
                    onChange={(e) => setBlogDesc(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white text-slate-950"
                    disabled={blogStatus === "sending"}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">Blog Body Content (HTML or Plain Text)</label>
                <textarea
                  rows={8}
                  placeholder="Write the full content body here..."
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white text-slate-950 font-sans"
                  disabled={blogStatus === "sending"}
                />
              </div>

              {blogStatus === "error" && (
                <div className="bg-rose-50 border border-rose-100 rounded-xl p-3 text-rose-700 text-xs font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> {blogError}
                </div>
              )}

              <button
                type="submit"
                className="w-fit bg-sky-900 hover:bg-sky-850 text-white font-bold px-6 py-3 rounded-xl transition-all shadow text-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
                disabled={blogStatus === "sending"}
              >
                {blogStatus === "sending" ? "Publishing Post..." : "Publish Blog Post"}
              </button>
            </form>
          </div>
        )}

        {/* Panel 3: Click Analytics */}
        {activeTab === "analytics" && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm overflow-hidden">
            <h3 className="font-outfit font-bold text-lg text-slate-900 mb-4">CTA Button Click Metrics</h3>
            {clicks.length === 0 ? (
              <div className="p-8 text-center text-slate-500 font-sans">
                No click analytics events tracked yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm font-sans">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider text-xs">
                      <th className="p-3">Page Path</th>
                      <th className="p-3">Button Identifier</th>
                      <th className="p-3">Button Text</th>
                      <th className="p-3">Click Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clicks.map((click, idx) => (
                      <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="p-3 font-semibold text-slate-900">{click.pathname}</td>
                        <td className="p-3 font-bold text-sky-900">{click.buttonId}</td>
                        <td className="p-3 text-slate-700 font-medium">"{click.text}"</td>
                        <td className="p-3 text-slate-555">{click.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Panel 4: Setup Manual */}
        {activeTab === "setup" && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm font-sans space-y-6">
            <div>
              <h3 className="font-outfit font-bold text-lg text-slate-900">Google Sheets Database Setup Instructions</h3>
              <p className="text-xs text-slate-500 mt-0.5">Learn how to link this admin dashboard to a Google Sheet database in 3 minutes.</p>
            </div>

            <div className="bg-sky-50 border border-sky-100 rounded-2xl p-5 text-sm text-sky-950 space-y-3 leading-relaxed">
              <strong className="block font-outfit text-base">How it works:</strong>
              <p>
                We use a simple Google Apps Script Web App as the database connector. It handles storing leads, analytics, and dynamic blogs directly inside your spreadsheet. No database servers or complexes GCP credentials required!
              </p>
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <strong className="block font-outfit text-base text-slate-900">Step-by-Step Setup:</strong>
              <ol className="list-decimal pl-5 space-y-3">
                <li>Create a new Google Sheet named <strong>Guruji Surgical DB</strong>.</li>
                <li>Add 3 tabs (sheets) named: <strong>leads</strong>, <strong>blogs</strong>, and <strong>clicks</strong>.</li>
                <li>In Google Sheets, go to <strong>Extensions &gt; Apps Script</strong>.</li>
                <li>Delete any code in the editor and paste the following script:
                  <pre className="bg-slate-900 text-slate-200 rounded-xl p-4 text-xs font-mono max-h-60 overflow-y-auto mt-2 select-all">
{`function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet();
  
  if (data.action === "saveLead") {
    var s = sheet.getSheetByName("leads");
    s.appendRow([new Date(), data.name, data.phone, data.date, data.status]);
  } else if (data.action === "saveClick") {
    var s = sheet.getSheetByName("clicks");
    s.appendRow([new Date(), data.pathname, data.buttonId, data.text, data.date]);
  } else if (data.action === "saveBlog") {
    var s = sheet.getSheetByName("blogs");
    s.appendRow([new Date(), data.slug, data.title, data.subtitle, data.description, data.author, data.content, data.date]);
  }
  
  return ContentService.createTextOutput(JSON.stringify({success: true}))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var action = e.parameter.action;
  var sheet = SpreadsheetApp.getActiveSpreadsheet();
  var result = [];
  
  if (action === "getLeads") {
    var s = sheet.getSheetByName("leads");
    var values = s.getDataRange().getValues();
    // Skip headers, map rows
    for (var i = 1; i < values.length; i++) {
      result.push({
        name: values[i][1],
        phone: values[i][2],
        date: values[i][3],
        status: values[i][4]
      });
    }
  } else if (action === "getClicks") {
    var s = sheet.getSheetByName("clicks");
    var values = s.getDataRange().getValues();
    for (var i = 1; i < values.length; i++) {
      result.push({
        pathname: values[i][1],
        buttonId: values[i][2],
        text: values[i][3],
        date: values[i][4]
      });
    }
  } else if (action === "getBlogs") {
    var s = sheet.getSheetByName("blogs");
    var values = s.getDataRange().getValues();
    for (var i = 1; i < values.length; i++) {
      result.push({
        slug: values[i][1],
        title: values[i][2],
        subtitle: values[i][3],
        description: values[i][4],
        author: values[i][5],
        content: values[i][6],
        date: values[i][7]
      });
    }
  }
  
  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}`}
                  </pre>
                </li>
                <li>Click <strong>Deploy &gt; New Deployment</strong>. Select type: <strong>Web App</strong>.</li>
                <li>Configure settings:
                  <ul className="list-disc pl-5 mt-1 space-y-1 text-slate-500">
                    <li>Execute as: <strong>Me (your email)</strong></li>
                    <li>Who has access: <strong>Anyone</strong> (this allows the website backend to securely post data)</li>
                  </ul>
                </li>
                <li>Click Deploy, authorize permissions, and copy the <strong>Web App URL</strong>.</li>
                <li>Add the Web App URL as an environment variable named <code>GOOGLE_SHEET_API_URL</code> on your hosting provider dashboard (e.g. Vercel).</li>
              </ol>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
