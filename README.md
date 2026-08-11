# Guruji Surgical Centre - Premium Urology Website

Production-ready, highly optimized Next.js App Router website for **Guruji Surgical Centre** located in Gurugram, Haryana, India.

## Technology Stack
- **Framework:** Next.js (latest stable version with App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (configured for Outpost & Inter typography)
- **Validation:** Zod (for lead verification forms)
- **Icons:** Lucide React (lightweight vectors)
- **SSG Compilation:** `generateStaticParams` used to compile all 51 service routes and 50 blog articles into static HTML at build time for extreme performance.

## Key Directories
- `/data/` - Global keyword registries (`seo-keyword-map.ts`) and article content collections.
- `/src/app/` - Layout structure, core static views, and dynamic parameters compiling SSG views.
- `/src/components/` - Header mega-menu, footer with disclaimer, mobile sticky navigation, and accessible forms.
- `/seo/` - Indexing checklist, cannibalisation audit, redirections registry, and validation scripts.

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```
   *Then open your browser and navigate to `http://localhost:3000`.*

3. Build production bundle (SSG compile):
   ```bash
   npm run build
   ```

4. Run production server locally:
   ```bash
   npm start
   ```

## Deploying to Hostinger

### Option 1: Hostinger Node.js Application (hPanel)
1. In Hostinger hPanel, go to **Websites** > **Manage** > **Node.js**.
2. Set **Node.js Version** to **20.x** (or 18.x+).
3. Set **Application Root** to `public_html` (or your domain root).
4. Set **Application Startup File** to `server.js` or `npm start`.
5. Upload the project files (including `.next`, `public`, `server.js`, `package.json`, `data/`).
6. In the Node.js dashboard, click **"Run npm install"** or run via SSH terminal.
7. Add your environment variables in `.env` or in the hPanel Environment Variables tab.

### Option 2: Hostinger VPS (Ubuntu with PM2)
1. SSH into your VPS: `ssh root@your_vps_ip`
2. Clone repository: `git clone https://github.com/Gangu3730/Guruji.git`
3. Enter directory and install:
   ```bash
   cd Guruji
   npm ci
   npm run build
   ```
4. Start with PM2:
   ```bash
   pm2 start server.js --name "guruji"
   pm2 save
   pm2 startup
   ```

### Option 3: Automated GitHub Actions (SFTP / SSH)
Set the following secrets in GitHub (**Settings** > **Secrets and variables** > **Actions**):
- `HOSTINGER_SFTP_SERVER`: Your Hostinger IP or domain name
- `HOSTINGER_SFTP_USERNAME`: Your Hostinger SFTP/FTP username
- `HOSTINGER_SFTP_PASSWORD`: Your Hostinger SFTP/FTP password
- `HOSTINGER_SFTP_PORT`: 22 (or your SFTP port)

## Environment Variables
Copy `.env.example` to `.env` and fill in:
- `ADMIN_PASSWORD`: Access secret for the `/admin` portal.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: Hostinger Titan or custom email credentials for patient inquiry notifications.
- `GOOGLE_SHEET_API_URL`: (Optional) Apps Script Web App URL for real-time lead and analytics sync.

## Audits & Verification Reports
Check root files (`PERFORMANCE_REPORT.md`, `ACCESSIBILITY_REPORT.md`, `QA_REPORT.md`) for detailed test metrics and compliance certifications.

