# Tapasya AI — Developer Glossary

This glossary clarifies every technical and business term used across the Tapasya AI project.

---

## 1. Frontend & Engineering Concepts

- **SPA (Single-Page Application):** A web application that loads a single HTML page (`index.html`) and dynamically rewrites page content as the user interacts with the app, without making full page reloads to the web server.
- **Vite:** A fast frontend build tool created by Evan You. Vite serves source code over native ES modules during development and bundles with Rollup for production.
- **HMR (Hot Module Replacement):** A feature of Vite that exchanges, adds, or removes modules while an application is running without a full browser reload, preserving component state.
- **React Hook:** Functions like `useState`, `useEffect`, and `useRef` that allow functional components to manage local state, execute lifecycle effects, and hold persistent references across renders.
  - `useState`: Holds component data (e.g. form fields, open/closed modal state).
  - `useEffect`: Triggers side effects when components mount, unmount, or dependencies change (e.g. keyboard listeners, scroll resets).
  - `useRef`: Retains a mutable reference to a DOM node (like the HTML5 `<canvas>` or an input element) without causing re-renders.
- **Virtual DOM:** A lightweight in-memory representation of the real DOM. React computes differences (diffing) and updates only the necessary elements in the actual browser DOM.
- **Framer Motion:** A production-grade animation library for React that uses spring physics and declarative props (`initial`, `animate`, `exit`, `variants`) to animate elements.
- **`AnimatePresence`:** A Framer Motion component that enables components to animate *out* when they are removed from the React component tree (e.g., closing the Lightbox modal or mobile menu).
- **Glassmorphism:** A modern UI design trend featuring translucent background elements with frosted blur effects (`backdrop-filter: blur(...)`), subtle light borders, and depth shadows.
- **Tailwind Utility Classes:** Atomic CSS classes (e.g., `flex`, `py-4`, `text-white/80`) that compile directly to compact CSS without writing custom stylesheet blocks.
- **Canvas 2D API:** The native HTML5 drawing context (`canvas.getContext('2d')`) used in `Hero.jsx` to render high-performance procedural graphics and particle networks.

---

## 2. Backend, Email & Infrastructure Terms

- **MOU (Memorandum of Understanding):** A formal, legally recognized institutional agreement between Tapasya AI and a partner school outlining curriculum scope, session frequency, and academic commitments.
- **Serverless Function:** Cloud compute code (e.g. AWS Lambda, Vercel Functions) that executes on-demand in response to HTTP events without maintaining a 24/7 dedicated server.
- **REST (Representational State Transfer):** An architectural style for networked applications using standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) with JSON payloads.
- **SMTP (Simple Mail Transfer Protocol):** The standard internet communication protocol used by servers to transmit email messages across networks.
- **Resend / SendGrid / Postmark:** Modern cloud email service providers (ESPs) providing transactional email APIs with deliverability tracking.
- **SPF (Sender Policy Framework):** An email authentication record in DNS that specifies which mail servers are authorized to send email on behalf of your domain (`tapasya.ai`).
- **DKIM (DomainKeys Identified Mail):** A cryptographic signature attached to outgoing emails that verifies the email was sent by the genuine domain owner and was not altered in transit.
- **DMARC (Domain-based Message Authentication, Reporting & Conformance):** An email security policy telling receiving mail servers (like Gmail or Outlook) how to handle messages that fail SPF or DKIM checks.
- **JSON (JavaScript Object Notation):** A lightweight text-based data interchange format based on key-value pairs and arrays.
- **Payload:** The core data transmitted in the body of an HTTP request or response (excluding headers and metadata).
- **Lightbox:** A modal dialog UI component that displays an enlarged photo while dimming the rest of the web page.
