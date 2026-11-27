# Tapasya AI — Project Architecture & Component Hierarchy

## 1. Architectural Model

Tapasya AI is architected as a **Static Jamstack Single-Page Application (SPA)** with client-side routing, static JSON data storage, and rich dynamic motion graphics.

```mermaid
graph TD
    subgraph Client [Browser Runtime]
        indexHTML[index.html] --> mainJSX[main.jsx: Root Bootstrap]
        mainJSX --> appJSX[App.jsx: React Router DOM]
        
        subgraph Routes [Client-Side Routing]
            appJSX -->|Route: /| Home[pages/Home.jsx]
            appJSX -->|Route: /privacy| Privacy[pages/PrivacyPolicy.jsx]
            appJSX -->|Route: /terms| Terms[pages/TermsOfUse.jsx]
        end
        
        subgraph HomePageComponents [Home Page Composition]
            Home --> Navbar[components/Navbar.jsx]
            Home --> Hero[components/Hero.jsx]
            Home --> About[components/About.jsx]
            Home --> Programs[components/Programs.jsx]
            Home --> Gallery[components/Gallery.jsx]
            Home --> Schools[components/Schools.jsx]
            Home --> Testimonials[components/Testimonials.jsx]
            Home --> Contact[components/Contact.jsx]
            Home --> Footer[components/Footer.jsx]
            Home --> SupportWidget[components/SupportWidget.jsx]
        end
        
        subgraph StaticData [Local JSON Data Store]
            Gallery -.->|Imports| sessionsJSON[(src/data/sessions.json)]
            Schools -.->|Imports| schoolsJSON[(src/data/schools.json)]
            Testimonials -.->|Imports| testimonialsJSON[(src/data/testimonials.json)]
        end
    end
```

---

## 2. Layered Architecture Breakdown

### Layer 1: Presentation & Design System
- **Entry Point:** [`index.html`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/index.html) mounts `<div id="root"></div>`.
- **CSS Engine:** [`src/index.css`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/index.css) implements Tailwind's base, components, and utility layers.
  - Custom glassmorphic cards (`.water-card`) with backdrop filters, semi-transparent backgrounds, and subtle borders.
  - Interactive inputs (`.water-input`) and glowing gradient buttons (`.btn-primary`).
  - Fluid background blobs (`.blob`, `.blob-1`, `.blob-2`) creating atmospheric depth.

### Layer 2: Routing & Layout Layer
- Managed by `react-router-dom` in [`src/App.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/App.jsx):
  - **`/` (Landing View):** Shows `<Navbar />`, `<Home />`, `<Footer />`, and the persistent floating `<SupportWidget />`.
  - **`/privacy` (Legal):** Displays standalone privacy terms for schools and minors.
  - **`/terms` (Legal):** Displays partnership terms, MOU expectations, and liability terms.

### Layer 3: Component Lifecycle & Animation Layer
- Powered by `framer-motion`:
  - `useInView`: Checks viewport entry to defer triggering animations until the user scrolls down to that section.
  - `AnimatePresence`: Smoothly unmounts elements (e.g. lightbox modal, chat popup, mobile drawer) with fade/scale exit animations.
  - Canvas Rendering: [`Hero.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/components/Hero.jsx) runs an active 60 FPS `requestAnimationFrame` loop that updates dynamic node velocities and redraws connections.

### Layer 4: Data & Business Logic Layer
- Flat JSON data files bundled during build:
  - No asynchronous fetch request or HTTP network latency on initial page load.
  - Content updates are made directly in JSON files without altering component JSX logic.

---

## 3. Data Travel & User Interaction Sequence

### Sequence A: Page Load & Section Scroll

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Browser
    participant Canvas as Hero NeuralCanvas
    participant IntersectionObserver as Framer useInView
    participant Component as Section Components

    User->>Browser: Enters https://tapasya.ai/
    Browser->>Browser: Loads bundle (React + Framer + Tailwind)
    Browser->>Canvas: Starts requestAnimationFrame (55 nodes, lines < 140px)
    Browser->>User: Displays animated Hero section
    User->>Browser: Scrolls down toward About section
    IntersectionObserver->>Component: Fires when section is within 50px of viewport
    Component->>Component: Starts CountUp number animation (0 -> 500+ students)
    Component->>User: Renders smooth slide-up cards
```

### Sequence B: Gallery Modal Interaction

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Grid as Gallery Grid (Gallery.jsx)
    participant Lightbox as Lightbox Modal
    participant JSON as sessions.json

    Grid->>JSON: Reads array of 5 photo session objects
    Grid->>User: Displays 5 photo cards with dates & captions
    User->>Grid: Clicks photo #2
    Grid->>Lightbox: Opens Lightbox with activeIndex = 1
    Lightbox->>User: Displays full-screen image overlay with keyboard controls
    User->>Lightbox: Presses ArrowRight or swipes left
    Lightbox->>Lightbox: activeIndex = (activeIndex + 1) % length
    Lightbox->>User: Transitions smoothly to photo #3
    User->>Lightbox: Presses Escape or clicks close button
    Lightbox->>Grid: onClose() -> Lightbox unmounts via AnimatePresence
```

### Sequence C: Live Support Chat Widget

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Widget as SupportWidget.jsx
    participant State as Local React State (messages)

    User->>Widget: Clicks bottom-right Chat button
    Widget->>Widget: setIsOpen(true) (Expands animated glass window)
    Widget->>User: Displays default welcome message from Tapasya AI Assistant
    User->>Widget: Types "Do you offer free workshops?" and presses Enter
    Widget->>State: Appends user message to state
    Widget->>Widget: setIsTyping(true) (Renders 3-dot animated bouncing indicator)
    Note over Widget: setTimeout(1200ms) simulation
    Widget->>Widget: Matches keyword 'workshop' or 'free'
    Widget->>State: Appends bot response explaining zero-cost 1-day workshop
    Widget->>Widget: setIsTyping(false)
    Widget->>User: Auto-scrolls to bottom and displays answer
```

---

## 4. Current Architectural Strengths & Limitations

### Strengths
1. **Zero Cold Starts:** Because the website is completely static, initial load time and Time to First Byte (TTFB) are nearly instantaneous on any global CDN.
2. **High Visual Standard:** Professional dark-mode palette (`#0A1349` navy, `#5B28C6` royal purple, `#06b6d4` water cyan), interactive particle canvas, and responsive glassmorphism.
3. **No Operational Database Maintenance:** No RDS, DynamoDB, or MongoDB connection pooling overhead for basic marketing visitors.

### Current Limitations (To Be Solved)
1. **Disconnected Form Submission:** The contact form in `Contact.jsx` is not wired to an email service or backend database.
2. **Hardcoded Chatbot:** `SupportWidget.jsx` does not query an LLM (such as Gemini API) or live human agent; it uses a rigid hardcoded `if/else` keyword classifier.
3. **Manual Content Management:** Adding new partner schools or photos requires manual Git commits to `schools.json` and `sessions.json` rather than an admin dashboard.
