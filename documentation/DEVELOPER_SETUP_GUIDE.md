# Tapasya AI — Developer Setup & Local Development Guide

## 1. System Requirements & Prerequisites

Before setting up Tapasya AI locally, ensure your workstation has:
- **Node.js:** `v18.17.0` or higher (Node 20 LTS recommended). Verify with `node -v`.
- **NPM:** `v9.0.0` or higher. Verify with `npm -v`.
- **Git:** Latest version.
- **Code Editor:** VS Code, Cursor, or WebStorm with Tailwind CSS and ESLint plugins.
- **Operating System:** Windows 10/11, macOS, or Linux.

---

## 2. Step-by-Step Installation

### Step 1: Clone & Navigate
```bash
cd d:/Tapasya-AI-main/Tapasya-AI-main
```

### Step 2: Install Node Dependencies
```bash
npm install
```
*Note: This will download React 18, Vite 5, Tailwind CSS 3, Framer Motion 11, and React Router DOM 6.*

### Step 3: Configure Environment Variables
Create a `.env.local` file in `d:/Tapasya-AI-main/Tapasya-AI-main/`:
```env
# Optional client variables (must be prefixed with VITE_)
VITE_SITE_URL=http://localhost:5173
VITE_CONTACT_EMAIL=hello@tapasya.ai
VITE_WHATSAPP_NUMBER=919508725672

# Email provider keys (when implementing the backend / serverless fix)
# RESEND_API_KEY=re_your_api_key_here
```

### Step 4: Run Local Development Server
```bash
npm run dev
```
The console will display:
```
  VITE v5.4.1  ready in 240 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```
Open `http://localhost:5173` in your browser.

---

## 3. Available NPM Scripts

| Script | Command | Purpose |
|---|---|---|
| **dev** | `npm run dev` | Starts local Vite development server with Hot Module Replacement (HMR). |
| **build** | `npm run build` | Compiles optimized, minified production assets into the `dist/` directory. |
| **preview** | `npm run preview` | Locally serves the production `dist/` folder for pre-deployment QA testing. |

---

## 4. How to Update Marketing Content

All dynamic content is organized in JSON files under [`src/data/`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data). No JSX modifications are required to add new records.

### Adding a New Partner School:
1. Open [`src/data/schools.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data/schools.json).
2. Add a new object at the end of the array:
   ```json
   {
     "id": 7,
     "schoolLogo": "https://ui-avatars.com/api/?name=KVS&background=0A1349&color=fff&size=80&bold=true",
     "schoolName": "Kendriya Vidyalaya, Kankarbagh",
     "location": "Patna, Bihar",
     "mouSignedDate": "2026-11-01",
     "status": "active"
   }
   ```

### Adding a New Gallery Photo:
1. Copy the photo (JPG/PNG/WEBP, recommended max 300KB) into `public/gallery/`.
2. Open [`src/data/sessions.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data/sessions.json).
3. Insert the entry at index 0:
   ```json
   {
     "id": 6,
     "image": "/gallery/session-6.jpg",
     "schoolName": "Kendriya Vidyalaya, Patna",
     "date": "2026-11-10",
     "caption": "Students building computer vision models with real-time gesture recognition."
   }
   ```

---

## 5. Troubleshooting & Developer FAQs

- **Q: Styles aren't appearing or Tailwind classes seem broken.**
  - **A:** Ensure `postcss.config.js` and `tailwind.config.js` are present in the project root and restart the dev server with `npm run dev`.
- **Q: Why are images in `/gallery` not loading?**
  - **A:** Files in the `/public` directory are served at the root URL path. Verify that the file path in `sessions.json` starts with a forward slash (e.g. `/gallery/session-1.jpg`).
- **Q: How do I test mobile responsiveness?**
  - **A:** Press `Ctrl + Shift + M` (or `Cmd + Shift + M` on Mac) in Chrome DevTools to test viewport widths (375px for iPhone, 768px for iPad, 1280px for desktop).
