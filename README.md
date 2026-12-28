# Ofada Technical School Ltd. (`www.ofadatech.ng`) — Revamped Website

A modern, complete, responsive Next.js (App Router) + Tailwind CSS website for **Ofada Technical School Ltd.** (*Skill Up For Income*), located in Ofada, Ogun State, Nigeria.

## What Was Revamped & Fixed
1. **Unified Sticky Navigation & Top Bar (`src/app/layout.js` & `Navbar.jsx`)**:
   - Added the missing header and navigation bar to the **Home** page so every page shares a consistent navigation experience.
   - Included a **Programmes** dropdown menu for instant access to all 11 departments, a live **Search Modal**, mobile drawer menu, and a high-contrast **Apply Now** button.
2. **Complete Multi-Page App Router Architecture (`src/app/`)**:
   - `/` (`page.js`) — Revamped Home page with corrected brand copy (*"Skill Up For Income"*, *"Practical Skills"*), impact metrics, 11 programmes showcase, Federal Ministry of Education TVET alignment, News & Events, Gallery preview, and Admissions CTA.
   - `/about` — School story, Vision, Mission, Core Values, Campus Facilities, and Leadership/Management structure.
   - `/programmes` & `/programmes/[slug]` — Filterable Programmes Directory plus dedicated detail pages for **all 11 programmes** (ICT, Fashion & Design, Catering & Hospitality, Makeup & Beauty, Branding & Graphics, Chemical & Allied, Solar PV & Electrical, Animal Husbandry, Poultry Production, Carpentry & Joinery, Bricklaying & Building).
   - `/admissions` — Clean 5-step application timeline, 2026 Important Dates, Eligibility & Document Checklist, Interactive FAQs with answers, and a working Online Application Form.
   - `/tvet` — Federal Ministry of Education TVET alignment, 4-stage pathway from Training to Employment/Entrepreneurship, and training areas.
   - `/student-life`, `/news`, `/gallery`, `/contact`, `/privacy-policy`, `/terms` — Built out every previously missing page so there are zero broken links.
3. **Clean Asset Integration**:
   - Configured to map directly to your existing `public/Assets/` folder (`/Assets/logo.jpg`, `/Assets/Home/ofada_school.jpg`, `/Assets/Home/electrical.jpg`, `/Assets/Home/TVETMou1.jpg`, etc.). Simply copy your `public/Assets` folder from `ofada_tech-main/public/Assets` into this project's `public/` directory.

## Quick Setup
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.
