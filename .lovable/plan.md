## Rakshitha Hospital — Static Website

A calm, trust-first, mobile-first site. No backend: every "submission" becomes a prefilled WhatsApp message to 9393584446.

### Design system
- Palette (placeholder until the logo arrives): deep medical blue `#0B5394` primary, soft green `#3FA66E` accent, white/warm off-white surfaces. Defined as oklch tokens in `src/styles.css` so a single swap re-themes the site once the real logo lands.
- Type: body sans (Source Sans 3 / Inter), headings in a warm serif for approachability. Loaded via `<link>` in the root route.
- Restrained motion only (no gradients, no parallax). Body text 16px+, tap targets ≥44px, high-contrast text.
- Real-looking hospital/care photography placeholders in fixed aspect-ratio containers (16:9 hero and gallery, 4:5 doctor headshots) so client photos drop in with no cropping surprises. Logo shown as a text wordmark for now.

### Pages (each its own route, own title/meta/OG)
1. **Home** — hero (name, "Friend for your health", est. 2012, WhatsApp CTA + Call Now `tel:04024144446`); trust strip (since 2012 · 23 departments · 38+ doctors · 24×7 Emergency); departments preview grid; 6 featured doctors; why-choose-us (4 props); testimonials slider (empty-ready); contact/map strip.
2. **About Us** — History, Mission, Vision, Values as four distinct sections + an "Accreditations" placeholder block ready for NABH/ISO badges.
3. **Departments** — all 23 as expandable cards; each links to Doctors filtered by that specialty. Vascular Surgery and Plastic Surgery included as cards #24–25 with a note in the handover list to confirm.
4. **Our Doctors** — filterable directory (chips by department + name search). Cards show photo placeholder, name, qualification, specialty tag, and a "Book Appointment with Dr. X" WhatsApp CTA with prefilled text. No timings/availability shown.
5. **Facilities** — 8-slot icon grid; prefilled with 24×7 Trauma & Emergency, Diagnostic Centre (Lab, X-ray, Ultrasound, ECG, 2D Echo, CT/MRI via partners), Physiotherapy & Rehab; remaining slots marked as pending.
6. **Health Packages** — 3 sample cards (title, price, inclusions, CTA) as a ready template.
7. **Testimonials** — quote-card grid/carousel + "Read more on Google" placeholder link.
8. **Gallery** — tabbed grid: Exteriors, Interiors, OT & Equipment, Team; lazy-loaded.
9. **Blog** — listing template (thumbnail, title, date, excerpt), empty state at launch.
10. **Contact** — full address, three labelled phone lines, `admin@rakshithahospital.com`, embedded Google Map, "Get Directions" button, and the enquiry form (Name, Phone, Preferred Department, Message) that composes a WhatsApp message.

### Site-wide
- Sticky header with all 10 links + green WhatsApp "Book Appointment" button; mobile drawer nav; floating WhatsApp button on mobile.
- Footer with NAP block, quick links, hours, emergency number.
- Shared components: `DepartmentCard`, `DoctorCard`, `WhatsAppButton`, `SectionHeading`, `PlaceholderNote`, `TestimonialSlider`.
- Data lives in typed files (`src/data/departments.ts`, `doctors.ts`, `facilities.ts`) so the client's final copy and photos are a one-file edit each.

### Department copy
Descriptions weren't included in the brief, so I'll write warm, plain-language 2–3 line text per department, kept in the data file for verbatim replacement when the client's copy arrives.

### SEO / technical
- Per-page titles and meta descriptions with local intent (e.g. "Cardiology Hospital in Dilsukhnagar | Rakshitha Hospital").
- JSON-LD `Hospital`/`MedicalOrganization` schema with consistent NAP, geo, telephone, and `availableService` for departments.
- Single `<h1>` per page, semantic sections, alt text everywhere, lazy-loaded gallery and doctor photos, `robots.txt` and favicon.

### Open items I'll surface on the page and in handover notes
Accreditation details, facilities list, package pricing, Vascular/Plastic Surgery as departments, live admin email (the `gamil.com` fallback is a likely typo), and the high-res logo for final palette + OG image.
