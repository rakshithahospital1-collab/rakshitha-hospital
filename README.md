# Rakshitha Health Hub

# Rakshitha Hospital — Static Website Build Prompt (for Lovable)

## 1. Project Overview

Build a professional, trust-first static website for **Rakshitha Hospital**, a multi-specialty hospital in Hyderabad established in 2012. Tagline: **"Friend for your health."** The site must feel calm, clean, and credible — this is a healthcare brand, not a startup. Avoid flashy animations, bold gradients, or trendy SaaS-style design. Think: readable, reassuring, mobile-first, fast-loading.

This is a **static site** (no backend/database). All "form submissions" should route to WhatsApp (`wa.me/919393584446`) or `mailto:` links — no server-side processing.

---

## 2. Brand & Design Direction

- **Logo**: Client will provide a high-resolution logo. Extract the primary and accent colors directly from the logo once received — do not default to a random palette. Until the logo is in hand, use a placeholder palette of deep medical blue (#0B5394), white, and a soft green accent (#3FA66E) for trust and cleanliness.
- **Typography**: A clean, highly legible sans-serif for body text (e.g. Inter, Source Sans, or similar). Headings can use a slightly warmer serif or a rounded sans for approachability — nothing sharp or corporate-cold.
- **Imagery**: Use warm, real-feeling photography placeholders (doctor-patient interaction, hospital exteriors, care moments) — not stock "shiny hospital corridor" clichés. Client will supply real photos of the building, wards, OT, and equipment within ~2 days; build the layout to slot these in cleanly (consistent aspect ratios, no awkward cropping).
- **Tone**: Warm but professional. Avoid clinical/cold language. Use plain-language department descriptions (already provided below) rather than jargon-heavy copy.
- **Accessibility**: High contrast text, large enough tap targets for older patients/families browsing on mobile, readable font sizes (16px+ body).

---

## 3. Site Architecture (Pages)

1. Home
2. About Us
3. Departments / Specialties
4. Our Doctors
5. Facilities
6. Health Packages *(placeholder — content pending from client)*
7. Patient Testimonials
8. Gallery
9. Blog
10. Contact Us

Sticky header nav with all pages, plus a persistent **"Book Appointment"** button (WhatsApp icon) visible in header on all pages and as a floating mobile button.

---

## 4. Page-by-Page Build Spec

### 4.1 Home Page
- **Hero section**: Hospital name, tagline "Friend for your health", est. 2012, one strong hero image (placeholder until client photos arrive), primary CTA "Book Appointment" (WhatsApp) + secondary CTA "Call Now" (`tel:04024144446`).
- **Trust strip**: Years of service ("Serving patients since 2012"), number of departments (21+), number of doctors (38+), 24×7 Emergency badge.
- **Departments preview**: Grid/carousel of department cards (icon + name), linking to full Departments page.
- **Featured doctors preview**: 4–6 doctor cards with photo placeholder, name, specialty — links to full Doctors page.
- **Why choose us**: 3–4 short value props (multi-specialty care, experienced consultants, 24×7 emergency & trauma centre, diagnostic centre on-site).
- **Testimonials preview**: 2–3 patient quotes (pending from client, ~5 days) — build as a carousel/slider component ready to receive content.
- **Contact/location strip**: Address, phone numbers, embedded Google Map, footer CTA.

### 4.2 About Us
- History (founded 2012), Mission, Vision, Values — build all four as distinct sub-sections since the client explicitly asked for this structure.
- Registration/accreditation section — **placeholder** (NABH/ISO/govt registration not yet provided; leave a clean "Accreditations" block ready to receive badges/logos later).
- Optional: leadership note or founder message (ask client if they want this — not in discovery sheet, but common for hospital "About" pages and adds trust).

### 4.3 Departments / Specialties
Full grid/list of all **21 departments**, each as an expandable card or dedicated block with the 2–3 line description already provided by the client. Departments to include (verbatim names + descriptions from discovery sheet):

1. General Medicine
2. General & Laparoscopic Surgery
3. Obstetrics & Gynaecology
4. Orthopaedics
5. Paediatrics
6. Urology
7. Oncology – Medical & Surgical
8. Anaesthesiology
9. Cardiology
10. Neurology & Neurosurgery
11. Nephrology
12. Pulmonology
13. Gastroenterology – Medical & Surgical
14. Endocrinology & Diabetology
15. Rheumatology
16. Psychiatry
17. Dermatology
18. ENT
19. Trauma & Emergency Centre
20. Physiotherapy & Rehabilitation
21. Preventive Health Care Centre
22. Healthy Ageing (Geriatric) Centre
23. Diagnostic Centre

*(Use the full descriptions the client wrote — copy is already final, don't rewrite it. Each department card should link through to the relevant doctors in the Doctors page via specialty filter.)*

**Flag for client**: Two specialties appear in the doctors list but not in this department list — **Vascular Surgery** and **Plastic Surgery**. Recommend adding these as two additional department cards so those doctors aren't orphaned on the site. Confirm with client before publishing.

### 4.4 Our Doctors
Build as a **filterable directory** — filter by department/specialty (client said availability/timing should NOT be shown, so no schedule fields — just Name, Qualification, Specialty, and photo once received in ~7 days).

Columns/fields per doctor card:
- Photo (placeholder headshot silhouette until client sends photos)
- Name
- Qualification (exact as provided — MBBS, MD, MS, DNB, DM, MCh, DGO, DPM, DDVL, DCH etc.)
- Specialty/Department tag (for filtering)

Full roster grouped by department (38 doctors):

**General Medicine**: Dr. Gautam Gogityala (MBBS, DNB); Dr. Aarvind (MBBS, DNB)

**General & Laparoscopic Surgery**: Dr. Shashi Kiran (MS); Dr. Mahender (MBBS, MS); Dr. P. Mallikarjun (MBBS, MS); Dr. C. Prathyusha (MS)

**Gastroenterology**: Dr. K. R. Venu Gopal Reddy (MD, DM)

**Obstetrics & Gynaecology**: Dr. I. Anupama (MBBS, MS); Dr. B. Bhagya Laxmi (MBBS, DGO); Dr. Himabindu (MS); Dr. Tejaswini V (MBBS, DGO)

**Cardiology**: Dr. Srinivas Reddy (MD, DM); Dr. Mallindra Swamy (MBBS, MD, DM)

**ENT**: Dr. M. Raja Sekhar Reddy (MBBS, MS)

**Orthopaedics**: Dr. Suneel (MS); Dr. B. Srinivasulu (MBBS, D.Ortho, MS); Dr. Vamshidhar Reddy J (MBBS, DNB)

**Dermatology**: Dr. Vikas (MBBS, DDVL)

**Pulmonology**: Dr. S. Rakesh Roshan (MD)

**Nephrology**: Dr. Nazna (MD, DM)

**Psychiatry**: Dr. Harikumar Rava (MBBS, DPM); Dr. Ravinder Edam (MBBS, MD)

**Neurology & Neurosurgery**: Dr. Jayavardhan (MBBS, MS, MCh); Dr. Prashanta Chihnara (MBBS, MCh, MS); Dr. Gouri Shankar (MS, MCh)

**Vascular Surgery**: Dr. A. Ranjeeth Kumar (MS, MCh)

**Oncology – Medical & Surgical**: Dr. A. Suboon Shakeoose (MBBS, MD, DNB); Dr. K. Girish Kumar (MS, DNB, MCh); Dr. Ravinder Reddy (MS, DNB)

**Paediatrics**: Dr. Praneeth Reddy (MBBS, DCH); Dr. K. Srikanth (MBBS, DCH); Dr. K. Srinivas (MBBS, DCH)

**Urology**: Dr. R. K. Prasad (MS, MCh)

**Endocrinology & Diabetology**: Dr. Vamshi Srirangam (MD, DM)

**Rheumatology**: Dr. K. V. Anil Kumar (MD, DNB, Rheumatology)

**Plastic Surgery**: Dr. Praveen Haresh (MS, MCh); Dr. Krishna Chaitanya (MS, MCh)

Each doctor should have a "Book Appointment with Dr. [Name]" WhatsApp CTA that pre-fills a message like: *"Hi, I'd like to book an appointment with Dr. [Name]."*

### 4.5 Facilities
**Placeholder section** — client has not yet specified which facilities to highlight (Emergency/24×7, Ambulance, Pharmacy, Diagnostic Lab, Blood Bank, OTs). Build a flexible icon-grid layout (6–8 slots) ready to receive this list. Pre-fill with what's already confirmed elsewhere in the discovery sheet: **24×7 Trauma & Emergency Centre**, **Diagnostic Centre** (Lab, X-ray, Ultrasound, ECG, 2D Echo, CT/MRI via partner centres), **Physiotherapy & Rehabilitation**.

### 4.6 Health Packages
**Placeholder page** — no package details provided yet. Build a clean card-grid template (title, price, inclusions, CTA) with 3 dummy/sample slots so it's ready to populate once the client shares pricing.

### 4.7 Patient Testimonials
Grid/carousel of quote cards (name, short quote, optional photo). Client confirmed testimonials/Google reviews are coming in ~5 days with permission — build the component now, populate later. Include a "Read more on Google" link placeholder for the Google Business listing.

### 4.8 Gallery
Masonry or grid gallery for hospital photos (building, reception, wards, OT, equipment) — client photos arriving in ~2 days. Organize into tabs/categories: Exteriors, Interiors, OT & Equipment, Team.

### 4.9 Blog
Simple blog listing template (title, thumbnail, date, excerpt) — client requested this as an added page for health tips content. No posts required at launch; just the template structure so content can be added later.

### 4.10 Contact Us
- Full address: H.No: 1-7-93, beside Aiyengar Bakery, Chaitanyapuri, Dilsukhnagar, K.V. Rangareddy, Telangana – 500060
- Phone numbers, clearly labeled by purpose:
  - Enquiries: 040-24144446
  - Appointments/WhatsApp: 9393584446
  - Additional line: 7093584446
- Email: admin@rakshithahospital.com *(client is setting this up — use as primary; note `Rakshithahospital4446@gamil.com` as a fallback only if the custom domain email isn't ready by launch — flag this to client, it also has a typo: "gamil.com" should likely be "gmail.com", worth confirming)*
- Embedded Google Map
- Contact form (static — submits via `mailto:` or a form-to-WhatsApp service like Formspree/Web3Forms configured to email admin@rakshithahospital.com)
- "Get Directions" button

---

## 5. Appointment Booking Flow (Site-wide)

Per client: booking should be a **mix of WhatsApp, phone call, and an online enquiry form**, all pointing to the same intake pipeline.

- Primary CTA everywhere: WhatsApp button → `https://wa.me/919393584446?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment`
- Secondary CTA: Click-to-call → `tel:+91XXXXXXXXXX` (enquiry line)
- Tertiary: A short enquiry form (Name, Phone, Preferred Department, Message) — since it's static, wire this to a free form-to-email/WhatsApp service (Formspree, Web3Forms, or similar) so submissions land in the hospital's inbox/WhatsApp without needing a backend.

---

## 6. Technical & SEO Notes

- Fully responsive, mobile-first (most patients will find this via phone search).
- Fast load — compress all images, lazy-load gallery and doctor photos.
- SEO basics: page titles/meta descriptions per page (e.g. "Cardiology Hospital in Dilsukhnagar | Rakshitha Hospital"), schema markup for local business/hospital (NAP — Name, Address, Phone — consistent across all pages and matching Google Business listing).
- Add structured data for the physical location to help local search / Google Maps visibility.
- Favicon and social share (OG) image using the hospital logo once received.

---

## 7. Open Items — Confirm With Client Before Final Handover

1. Accreditation/registration details (NABH, ISO, govt registration no.) — not yet provided.
2. Special facilities list (Ambulance, Pharmacy, Blood Bank, OT count, etc.) — not yet provided.
3. Health check-up packages — not yet provided.
4. Vascular Surgery & Plastic Surgery — confirm these should be added as departments (currently only appear via doctor list, not the department list).
5. Correct admin email — confirm `admin@rakshithahospital.com` is live before launch; current Gmail fallback has a likely typo (`gamil.com`).
6. Logo file (high-res) — pending, needed to finalize the color palette.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://rakshitha-health-hub.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/803bc4cc-3764-4e2e-a70b-ce5ee9c7ff71).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
