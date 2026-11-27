# Tapasya AI — Complete Page-by-Page & Feature Guide

This guide breaks down every page, component, user interaction, and data workflow in the Tapasya AI application.

---

## Complete User Journey Map

```mermaid
journey
    title Typical Visitor Journey on Tapasya AI
    section Land on Website
      Arrive at Home Page: 5: User
      Watch Neural Particle Canvas: 5: User
      Read Headline & Mission: 4: User
    section Explore Programs & Credibility
      View 4 Educational Pillars: 4: User
      Inspect CountUp Stats (500+ students): 5: User
      Compare Free Workshop vs Monthly Program: 5: User
      Browse Real Photos in Workshop Gallery: 5: User
      Review Partner Schools & Testimonials: 5: User
    section Contact & Conversion
      Open Support Widget & Ask Questions: 4: User
      Fill & Submit Partnership Form: 2: User (Fails to email admins)
      Click WhatsApp Button for Instant Call: 5: User
```

---

## Page 1: Home Page (`/`)

### 1.1 Purpose of this Page
The Home page ([`src/pages/Home.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/pages/Home.jsx)) is the core marketing storefront and primary conversion funnel for Tapasya AI. It introduces the company's educational mission, validates institutional credibility with school logos and classroom photographs, outlines program offerings, and collects partnership inquiries from school principals and decision-makers.

### 1.2 Component Breakdown

---

### Component: `Navbar.jsx`
- **Purpose:** Persistent top navigation bar across the landing page with mobile responsiveness.
- **What the user sees:**
  - Logo (`TAPASYA AI`), nav links (`Home`, `About`, `Programs`, `Gallery`, `Schools`, `Contact`), and a prominent `Partner With Us` CTA button.
  - On mobile (<768px): A hamburger menu button that opens a smooth slide-out glass drawer.
  - On scroll (>20px): Background transitions from transparent to a frosted blur (`.glass-nav`).
- **User Actions & Events:**
  - Clicking any nav link (`#about`, `#programs`, etc.) calls `handleNavClick()`, which uses `document.querySelector(href).scrollIntoView({ behavior: 'smooth' })`.
  - Clicking `Partner With Us` smoothly scrolls the page straight to the `#contact` section.
- **Backend/API/DB:** None (Client-side DOM smooth scroll).

---

### Component: `Hero.jsx`
- **Purpose:** Above-the-fold high-impact introduction establishing Tapasya AI's authority in AI school education.
- **What the user sees:**
  - Animated 2D canvas background simulating active synaptic neural connections (55 glowing purple nodes bouncing and dynamically drawing interconnecting lines when distance is under 140px).
  - Badge: `"Preparing Students for the AI Era"`.
  - Main Heading: `"Practical AI Education for Tomorrow's Leaders"`.
  - Subtitle explaining hands-on workshops and progressive curriculum for schools.
  - Primary CTA: `"Explore Programs"` and Secondary CTA: `"Book Free Workshop"`.
  - Trust indicators: `"6+ Partner Schools"`, `"500+ Students Trained"`, `"Zero-Cost Intro Workshops"`.
- **User Actions & Events:**
  - Clicking `"Explore Programs"` scrolls to `#programs`.
  - Clicking `"Book Free Workshop"` scrolls to `#contact`.
- **Backend/API/DB:** None (Canvas 2D loop running client-side).

---

### Component: `About.jsx`
- **Purpose:** Explains Tapasya AI's mission, pedagogical methodology, and quantitative impact.
- **What the user sees:**
  - Three core pillars in glassmorphism cards:
    1. *Our Mission:* Accessible AI education for all students across India.
    2. *What We Teach:* Machine learning, computer vision, AI ethics, real-world project building.
    3. *Why Tapasya AI:* Hands-on learning without theoretical jargon; formal MOUs with schools.
  - Dynamic Animated Counters (`CountUp` component):
    - `6+` Schools Partnered
    - `500+` Students Trained
    - `48+` Sessions Conducted
    - `97%` Satisfaction Rate
- **User Actions & Events:**
  - When the user scrolls into view, `CountUp` triggers an interval (`setInterval` 16ms) animating numbers from 0 up to their target values over 2000ms.
- **Backend/API/DB:** None (Static numbers defined in `stats` array).

---

### Component: `Programs.jsx`
- **Purpose:** Compares the two educational offerings available to schools.
- **What the user sees:** Two side-by-side comparative cards:
  1. **Free Introductory Workshop (Green/Emerald Accent):**
     - Target: Grades 8–12.
     - Highlights: 1-Day, On-Site, Zero Cost, Interactive AI Demos, Q&A with Educators.
     - CTA: `"Book Your Free Workshop"` (anchors to `#contact`).
  2. **Monthly AI Skills Program (Purple Glow Accent - Highlighted Card):**
     - Highlights: 4 sessions/month, progressive curriculum (ML → Vision → NLP → Ethics), formal MOU, student projects, faculty progress reports.
     - CTA: `"Partner With Us"` (anchors to `#contact`).
- **User Actions & Events:**
  - Clicking either CTA scrolls the user directly to the `#contact` form.
- **Backend/API/DB:** None.

---

### Component: `Gallery.jsx`
- **Purpose:** Visual evidence of genuine classroom sessions and student engagement.
- **What the user sees:**
  - Filterable/sorted grid of real photographs taken at workshops (e.g. NIELIT Muzaffarpur, Daudpur, Brahmapura).
  - Hover zoom animations (`scale-105`), school name labels, session dates, and descriptive captions.
  - Fullscreen Lightbox Modal when a photo is clicked.
- **User Actions & Events:**
  - Clicking a photo sets `active` index and displays the `<Lightbox />` overlay.
  - In Lightbox:
    - Pressing keyboard `Escape` or clicking the `X` button closes the modal.
    - Pressing `ArrowLeft` or clicking the Left chevron navigates to the previous photo.
    - Pressing `ArrowRight` or clicking the Right chevron navigates to the next photo.
    - Touch swipe left/right gestures are supported for mobile users (`handleTouchStart` and `handleTouchEnd` detecting horizontal delta > 50px).
- **Backend/API/DB:**
  - Reads data from local JSON file [`src/data/sessions.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data/sessions.json). No external API or database is queried.

---

### Component: `Schools.jsx`
- **Purpose:** Institutional social proof showing existing school partnerships.
- **What the user sees:**
  - Counter badge: `"6 Partnered Schools and Growing"`.
  - Grid of partner cards: Delhi Public School Noida, Ryan International School Gurgaon, St. Mary's Convent School Lucknow, Amity International School Noida, Lotus Valley International, Springdales School.
  - Each card shows school logo avatar, school name, location, and the date the MOU was signed.
- **Backend/API/DB:**
  - Reads data directly from [`src/data/schools.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data/schools.json).

---

### Component: `Testimonials.jsx`
- **Purpose:** Qualitative social proof from school leaders and students.
- **What the user sees:**
  - An animated single-card slider featuring quotes from principals, vice principals, students, and IT coordinators.
  - Avatar, name, role, school affiliation, and previous/next navigation buttons.
- **User Actions & Events:**
  - Clicking `<` or `>` transitions the card with an exit/entry animation via Framer Motion's `<AnimatePresence mode="wait">`.
- **Backend/API/DB:**
  - Reads data from [`src/data/testimonials.json`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/data/testimonials.json).

---

### Component: `Contact.jsx` (⚠️ Critical Bug Location)
- **Purpose:** Primary lead capture form for school principals and academic coordinators.
- **What the user sees:**
  - Left column: Contact details card (Email: `hello@tapasya.ai`, Phone: `+91 95087 25672`, Location: `Patna, Bihar, India`, WhatsApp link).
  - Right column: Interactive Partnership Inquiry Form with fields:
    - `Your Name *` (Required text input)
    - `School Name *` (Required text input)
    - `Email Address *` (Required email input)
    - `Phone Number` (Optional telephone input)
    - `Message` (Optional multiline textarea)
    - Submit Button: `"Send Partnership Inquiry"`
- **What happens when the user submits the form:**
  - `handleSubmit(e)` is invoked.
  - `e.preventDefault()` prevents standard browser form post.
  - `setLoading(true)` displays a spinning loading indicator on the button.
  - After a 1200ms `setTimeout`, `setLoading(false)` and `setSubmitted(true)` are called.
  - The form is replaced by a success card: `"Message Received! Thank you for reaching out. Our team will get back to you within 24 hours."`
- **What actually happens behind the scenes:**
  - **NOTHING.** No HTTP request is fired. No email is sent. The entered form state is permanently lost in browser memory. (See [Contact Us Bug Analysis](./CONTACT_US_BUG_ANALYSIS.md) for full breakdown).

---

### Component: `SupportWidget.jsx`
- **Purpose:** Floating multi-channel support widget providing automated answers and instant WhatsApp routing.
- **What the user sees:**
  - Bottom-right floating stack containing:
    1. WhatsApp direct launcher button (green circle with WhatsApp icon).
    2. Tapasya AI chat toggle button (purple gradient circle with chat bubble icon).
  - Clicking the chat button toggles open a 450px frosted glass chat window titled `"Tapasya AI Support (Always online)"`.
  - Default welcome message from bot.
  - Chat input box with send button.
- **User Actions & Events:**
  - User types a query (e.g., *"How much does the program cost?"*) and presses Enter.
  - The user's message is appended to the message list.
  - A 3-dot typing animation appears for 1200ms.
  - The component checks query text for keywords (`workshop`, `program`, `contact`, `partner`).
  - Appropriate pre-canned text response is appended to the thread.
  - Chat automatically scrolls to the newest message.

---

### Component: `Footer.jsx`
- **Purpose:** Site footer providing legal compliance links, directory navigation, and back-to-top functionality.
- **What the user sees:**
  - Brand summary, Quick Links (`Home`, `About Us`, `Programs`, `Gallery`, `Our Schools`, `Contact`), Program Links (`Free Workshop`, `Monthly AI Program`, `School Partnership`, `MOU Process`), Social Links (`LinkedIn`, `Instagram`, `Twitter / X`, `WhatsApp`), and legal links (`Privacy Policy`, `Terms of Use`).
  - Bottom copyright: `"© 2026 Tapasya AI. All rights reserved."`
  - Back to Top button (`Scroll to top`) that executes `window.scrollTo({ top: 0, behavior: 'smooth' })`.

---

## Page 2: Privacy Policy (`/privacy`)

### Purpose & Structure
[`src/pages/PrivacyPolicy.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/pages/PrivacyPolicy.jsx) provides a legally compliant privacy notice specifically tailored to school workshops and minor student data protection.
- **Header:** Branded banner with `<BrandMark />` and page title.
- **Last Updated:** 22 September 2026.
- **Plain-Language Summary Box:** Explains clearly that data is collected solely to conduct school workshops, and Tapasya AI never sells student personal information.
- **11 Legal Sections:**
  1. Who we are
  2. Information we collect (direct school inquiries, student data, workshop photos)
  3. How we use your information
  4. Legal basis for processing
  5. Photographs and video from school sessions
  6. Sharing your information
  7. Data retention
  8. Security
  9. Your rights
  10. Children's privacy
  11. Contact us (`privacy@tapasya.ai`)
- **Lifecycle:** Invokes `useEffect(() => { window.scrollTo(0, 0) }, [])` upon mount to ensure the user starts at the top of the document.

---

## Page 3: Terms of Use (`/terms`)

### Purpose & Structure
[`src/pages/TermsOfUse.jsx`](file:///d:/Tapasya-AI-main/Tapasya-AI-main/src/pages/TermsOfUse.jsx) governs the legal agreement between Tapasya AI, partner schools, students, and website visitors.
- **Header:** Branded gradient header with `<BrandMark />`.
- **On This Page Index:** 16 anchor-linked topics for rapid navigation:
  1. Acceptance of terms
  2. Who can use our services
  3. Description of services (free workshop vs monthly program)
  4. School partnerships and MOUs
  5. Payment, fees, and refunds
  6. Acceptable use of this website
  7. Intellectual property
  8. Session photographs and content license
  9. Third-party links
  10. Disclaimers
  11. Limitation of liability
  12. Indemnification
  13. Suspension and termination
  14. Governing law and disputes (Patna, Bihar jurisdiction)
  15. Changes to these terms
  16. Contact us (`legal@tapasya.ai`)
- **Lifecycle:** Invokes `useEffect(() => { window.scrollTo(0, 0) }, [])` upon mount.
