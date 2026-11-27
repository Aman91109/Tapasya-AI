# Tapasya AI — Technology Stack Deep Dive

This document details every technology, framework, runtime, and third-party dependency found in the Tapasya AI codebase.

---

## 1. Core Frameworks & Libraries

### 1.1 React 18 (`v18.3.1`)
- **What it is:** A declarative, component-based JavaScript library for building user interfaces maintained by Meta and an open-source community.
- **Why this project uses it:** Provides state management (`useState`, `useEffect`, `useRef`), reusable UI components, and virtual DOM diffing for fast rendering of animated elements and modals.
- **Where it is used:** Every single file under `src/components/`, `src/pages/`, and `src/App.jsx`.
- **Files to study first:**
  - [`src/main.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/main.jsx#L1-L11) (DOM root creation via `ReactDOM.createRoot`)
  - [`src/App.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/App.jsx#L1-L30) (Parent component hierarchy)

### 1.2 Vite (`v5.4.1`) & `@vitejs/plugin-react` (`v4.3.1`)
- **What it is:** A next-generation frontend build tool and development server created by Evan You. It leverages native ES modules in the browser during development and compiles with Rollup for production.
- **Why this project uses it:** Provides instant hot module replacement (HMR), sub-second server startup, and fast production tree-shaking and minification compared to legacy tools like Webpack.
- **Where it is used:** Build and dev pipeline configuration.
- **Files to study first:**
  - [`vite.config.js`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/vite.config.js#L1-L6)
  - [`package.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/package.json#L6-L10) (NPM scripts: `dev`, `build`, `preview`)

### 1.3 Tailwind CSS (`v3.4.10`), PostCSS (`v8.4.41`), Autoprefixer (`v10.4.20`)
- **What it is:** A utility-first CSS framework that compiles atomic CSS classes directly into a highly optimized stylesheet.
- **Why this project uses it:** Allows rapid design iterations without context switching between CSS and JSX. Enables responsive design (`sm:`, `md:`, `lg:`), hover states, glassmorphism, and custom fluid gradients.
- **Where it is used:** Throughout all JSX classNames and custom layer classes in `src/index.css`.
- **Custom Theme Extensions in this project:**
  - **Colors:**
    - Navy: `DEFAULT: #0A1349`, `light: #0E1A5E`, `dark: #060C30`
    - Purple: `DEFAULT: #5B28C6`, `light: #7B4FD4`, `dark: #4518A8`, `glow: #8B5CF6`
    - Cyan: `water: #06b6d4`, `light: #38bdf8`
  - **Fonts:**
    - Heading: `Space Grotesk`, sans-serif
    - Body: `Inter`, sans-serif
  - **Custom Animations:** `float`, `pulseGlow`, `blob-float`, `shimmer`, `ripple`, `fadeInUp`
- **Files to study first:**
  - [`tailwind.config.js`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/tailwind.config.js#L1-L77)
  - [`src/index.css`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/index.css#L1-L375)

### 1.4 Framer Motion (`v11.3.8`)
- **What it is:** A production-ready motion library for React that simplifies declarative animations, gesture handling, layout transitions, and exit animations.
- **Why this project uses it:** Powering the visual polish:
  - Scroll-triggered entrance animations (`useInView`)
  - Staggered child reveals (`containerVariants`, `itemVariants`)
  - Floating ambient blobs and pulse effects
  - Modal lightbox mount/unmount animations via `<AnimatePresence>`
  - Mobile slide-out drawer menu in Navbar
  - Support chat widget open/collapse transitions
- **Where it is used:**
  - [`src/components/Hero.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Hero.jsx#L2)
  - [`src/components/About.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/About.jsx#L2)
  - [`src/components/Programs.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Programs.jsx#L2)
  - [`src/components/Schools.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Schools.jsx#L2)
  - [`src/components/Gallery.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Gallery.jsx#L2)
  - [`src/components/Testimonials.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Testimonials.jsx#L2)
  - [`src/components/Contact.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Contact.jsx#L2)
  - [`src/components/SupportWidget.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/SupportWidget.jsx#L2)
  - [`src/components/Navbar.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Navbar.jsx#L2)

### 1.5 React Router DOM (`v6.26.1`)
- **What it is:** The standard client-side routing library for React web applications.
- **Why this project uses it:** Enables single-page routing without full page reloads, managing URLs for the root (`/`), Privacy Policy (`/privacy`), and Terms of Use (`/terms`).
- **Where it is used:**
  - [`src/App.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/App.jsx#L1-L26)
  - [`src/components/Footer.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Footer.jsx#L1) (Uses `<Link to="/privacy">` and `<Link to="/terms">`)

---

## 2. Graphic & Canvas Technologies

### 2.1 HTML5 2D Canvas Neural Particle Engine
- **What it is:** Direct programmatic raster graphics rendering via HTML5 `<canvas>` 2D Context API.
- **Why this project uses it:** Creates an organic, interactive neural network simulation in the Hero background with 55 autonomous moving nodes, collision boundary reflection, and proximity line connections (`dist < 140px`).
- **Where it is used:** Inside component `NeuralCanvas()` within [`src/components/Hero.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Hero.jsx#L4-L72).

### 2.2 SVG Vector Graphics
- **What it is:** Scalable Vector Graphics for resolution-independent icons and branding.
- **Why this project uses it:** Provides crisp icons (social logos, checkmarks, quote marks, arrow indicators) with minimal byte size.
- **Where it is used:**
  - [`src/components/BrandMark.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/BrandMark.jsx) (Official Tapasya AI geometric logo glyph)
  - Icons across all buttons, inputs, and cards.

---

## 3. Data & Storage Layer

| Layer | Implementation | Description |
|---|---|---|
| **Database** | None (Static Flat JSON Files) | No SQL or NoSQL database is currently integrated. |
| **Partner Schools Data** | [`src/data/schools.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data/schools.json) | 6 active partner school profiles with MOU dates and avatars. |
| **Session Gallery Data** | [`src/data/sessions.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data/sessions.json) | 5 photography records of NIELIT Muzaffarpur classroom workshops. |
| **Testimonials Data** | [`src/data/testimonials.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data/testimonials.json) | 4 quotes from principals, vice principals, students, and IT coordinators. |

---

## 4. External Services & Third-Party Integrations

1. **Google Fonts CDN:**
   - Preconnected in [`index.html`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/index.html#L14-L16).
   - Loads weights `300, 400, 500, 600, 700` for `Space Grotesk` and `Inter`.
2. **UI Avatars API (`https://ui-avatars.com`):**
   - Generates initials-based SVG/PNG profile pictures on the fly for partner schools and testimonials without requiring uploaded static image files.
3. **WhatsApp Web Click-to-Chat API (`https://wa.me/919508725672`):**
   - Direct link in `Navbar`, `Contact`, `Footer`, and floating action button in `SupportWidget` to start an immediate WhatsApp chat with the Tapasya AI admissions desk.
