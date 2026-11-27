# Tapasya AI — Project Overview

## 1. Executive Summary

**Tapasya AI** (`tapasya.ai`) is an educational technology (EdTech) initiative and marketing platform designed to bring practical Artificial Intelligence and computer science education to school students (specifically Grades 8–12 / ages 14–18) across India. 

Headquartered in **Patna, Bihar, India**, the organization operates through a **B2B institutional partnership model** with schools:
1. **Free Introductory Workshops:** Full-day, zero-cost, on-site immersion workshops conducted at partner schools to introduce artificial intelligence fundamentals, computer vision, natural language processing, and ethical considerations.
2. **Monthly AI Skills Program:** A recurring, curriculum-based paid program consisting of 4 structured sessions per month covering Python, Machine Learning, Computer Vision, and hands-on project creation, formalized via an institutional Memorandum of Understanding (MOU).

---

## 2. Business Model & Core Value Proposition

```mermaid
flowchart LR
    A[School Outreaches / Discovery] --> B[Free 1-Day AI Workshop]
    B --> C{School Leadership Interest}
    C -->|High Student Engagement| D[Sign Formal MOU]
    D --> E[Monthly Paid AI Skills Program]
    E --> F[Student Projects & Certifications]
```

- **Target Audience:** School principals, academic directors, IT coordinators, computer teachers, and students.
- **Geographic Footprint:** Active collaborations across institutions in Bihar, Uttar Pradesh, Haryana, and Delhi NCR (e.g., NIELIT Muzaffarpur, Delhi Public School Noida, Ryan International School Gurgaon).
- **Core Philosophy:** Demystifying AI not as a theoretical elective, but as a practical life skill taught through interactive live demos, code labs, and project presentations.

---

## 3. High-Level Technical Architecture

The current codebase is a **modern, single-page application (SPA)** built with:
- **Build Engine & Dev Server:** Vite 5.4
- **UI Framework:** React 18.3 (Client-side rendering)
- **Styling & Design System:** Tailwind CSS 3.4 with custom glassmorphism and water-physics gradients
- **Animation Framework:** Framer Motion 11.3 (physics-based scroll triggers, entry transitions, modal overlays)
- **Routing:** React Router DOM 6.26 (HTML5 History API)
- **Data Layer:** Static JSON flat files located in `src/data/`

```
d:/Tapasya-AI-main/Tapasya-AI-main/
├── public/                 # Static assets (logos, gallery photos, favicon)
├── src/
│   ├── components/         # Modular React UI components
│   ├── data/               # Static JSON data files (CMS replacement)
│   ├── pages/              # Route views (Home, PrivacyPolicy, TermsOfUse)
│   ├── App.jsx             # Top-level client router and layout wrapper
│   ├── index.css           # Tailwind base, utilities, and custom glassmorphism
│   └── main.jsx            # Application root bootstrap
├── package.json            # Dependencies and build scripts
├── tailwind.config.js      # Custom theme colors, animations, keyframes
└── vite.config.js          # Vite build pipeline configuration
```

---

## 4. Current State & Missing Infrastructure

> [!IMPORTANT]
> **Key Architectural Finding for New Developers:**
> The current codebase is **100% frontend only**. There is **no Node.js/Python backend server**, **no live database server**, and **no server-side email dispatch engine**. 
> - Form submissions on the Contact Us page are currently simulated using a client-side JavaScript timer (`setTimeout`).
> - The live chat widget (`SupportWidget.jsx`) operates purely via local keyword matching in the browser.
> - Data for schools, sessions, and testimonials is read directly from static JSON files.

---

## 5. Developer Fast-Track Index

| To Understand... | Start With File |
|---|---|
| Application Entry Point | [`src/main.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/main.jsx) |
| Route Definitions & Layout | [`src/App.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/App.jsx) |
| Main Landing Page Composition | [`src/pages/Home.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/pages/Home.jsx) |
| Partnership Contact Form (Bug Location) | [`src/components/Contact.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Contact.jsx) |
| AI Interactive Chatbot Widget | [`src/components/SupportWidget.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/SupportWidget.jsx) |
| Design Tokens & Theme Colors | [`tailwind.config.js`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/tailwind.config.js) |
| JSON Content Repositories | [`src/data/`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data) |
