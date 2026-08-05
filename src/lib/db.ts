import fs from "fs";
import path from "path";

// Ensure local directory paths are resolved correctly in Next.js Server Side
const getDbPath = (filename: string) => {
  // Save in scratch/ or data/ directory in root of the project
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return path.join(dir, filename);
};

// Helper to read JSON database file
const readJson = (filename: string): any[] => {
  const filePath = getDbPath(filename);
  if (!fs.existsSync(filePath)) {
    return [];
  }
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data || "[]");
  } catch (err) {
    console.error(`Error reading database file ${filename}:`, err);
    return [];
  }
};

// Helper to write JSON database file
const writeJson = (filename: string, data: any[]) => {
  const filePath = getDbPath(filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error(`Error writing database file ${filename}:`, err);
  }
};

// Helper to sync record to Google Sheets Apps Script Web App
const syncToGoogleSheets = async (action: string, payload: any) => {
  const sheetUrl = process.env.GOOGLE_SHEET_API_URL;
  if (!sheetUrl) {
    return;
  }
  try {
    const res = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...payload }),
    });
    if (!res.ok) {
      console.warn(`[GSheet Sync] Remote Google Sheets API returned status: ${res.status}`);
    }
  } catch (err) {
    console.error("[GSheet Sync] Failed to connect to Google Sheets Apps Script:", err);
  }
};

export const db = {
  // Leads Manager
  saveLead: async (lead: { name: string; phone: string; date: string; status: string }) => {
    const leads = readJson("leads-db.json");
    leads.unshift(lead); // Put new lead at the top
    writeJson("leads-db.json", leads);
    await syncToGoogleSheets("saveLead", lead);
  },
  getLeads: async (): Promise<any[]> => {
    const sheetUrl = process.env.GOOGLE_SHEET_API_URL;
    if (sheetUrl) {
      try {
        const res = await fetch(`${sheetUrl}?action=getLeads`);
        if (res.ok) {
          const remoteData = await res.json();
          if (Array.isArray(remoteData)) {
            // Write back to local cache
            writeJson("leads-db.json", remoteData);
            return remoteData;
          }
        }
      } catch (err) {
        console.warn("[GSheet Fetch] Falling back to local leads cache due to connection failure.");
      }
    }
    return readJson("leads-db.json");
  },

  // Click Analytics Manager
  saveClick: async (click: { pathname: string; buttonId: string; text: string; date: string }) => {
    const clicks = readJson("analytics-db.json");
    clicks.push(click);
    writeJson("analytics-db.json", clicks);
    await syncToGoogleSheets("saveClick", click);
  },
  getClicks: async (): Promise<any[]> => {
    const sheetUrl = process.env.GOOGLE_SHEET_API_URL;
    if (sheetUrl) {
      try {
        const res = await fetch(`${sheetUrl}?action=getClicks`);
        if (res.ok) {
          const remoteData = await res.json();
          if (Array.isArray(remoteData)) {
            writeJson("analytics-db.json", remoteData);
            return remoteData;
          }
        }
      } catch (err) {
        console.warn("[GSheet Fetch] Falling back to local analytics cache due to connection failure.");
      }
    }
    return readJson("analytics-db.json");
  },

  // Dynamic Blog Publisher
  saveBlog: async (blog: { slug: string; title: string; subtitle: string; description: string; author: string; content: string; date: string }) => {
    const blogs = readJson("dynamic-blogs-db.json");
    blogs.unshift(blog);
    writeJson("dynamic-blogs-db.json", blogs);
    await syncToGoogleSheets("saveBlog", blog);
  },
  getBlogs: async (): Promise<any[]> => {
    const sheetUrl = process.env.GOOGLE_SHEET_API_URL;
    if (sheetUrl) {
      try {
        const res = await fetch(`${sheetUrl}?action=getBlogs`);
        if (res.ok) {
          const remoteData = await res.json();
          if (Array.isArray(remoteData)) {
            writeJson("dynamic-blogs-db.json", remoteData);
            return remoteData;
          }
        }
      } catch (err) {
        console.warn("[GSheet Fetch] Falling back to local blogs cache.");
      }
    }
    return readJson("dynamic-blogs-db.json");
  }
};
