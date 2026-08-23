# Sapidity — Premium Single-Page Logistics Website

A static, single-page scrolling site for Sapidity Services & Technologies Pvt. Ltd., built from the exact content in the uploaded corporate profile.

## Design system
- Deep navy base (#0B1C2D / #0F172A), gold accent (#D4A017), cream (#F8F5F0) and light slate surfaces — all defined as semantic tokens in `src/styles.css` (oklch), no hardcoded colors in components.
- Mode-accent colors used sparingly on icons/cards: teal (sea), sky (air), green (rail), orange (road).
- Inter (via a font link in the root route), bold large headline scale, refined body sizing.
- Soft rounded cards, thin gold rules, pill tags, subtle hover lift, generous whitespace.

## Sections (in order, one page)
1. Hero — dark navy with abstract world-route graphic and Pune → Nhava Sheva → Singapore → Rotterdam dotted route; SAPIDITY wordmark with gold wing mark; headline, subheadline, four pill tags, gold "Get a Quote" + outline "Explore Services"; stats row: 18+ Years / 04 Transport Modes / Global Agent Network / 360° Cargo Visibility.
2. About — two columns: company story (exact profile copy) + Mission and Vision cards; dark "Our Promise" banner; six objectives as an icon grid.
3. Core Values — "What We Stand For": Integrity, Customer First, Excellence, Innovation, Commitment.
4. Services Overview — "Every Mode. One Manifest.", 8 icon cards with colored top accents.
5. Capabilities in Detail — Sea, Air, Rail, Road blocks with "What's Included" and "Key Benefits" lists verbatim from the profile.
6. Specialized Services — "Beyond the Basics": Customs Clearance, Warehousing, Project Cargo, Break Bulk with bullet capabilities.
7. Why Choose Sapidity — 6 differentiator cards (3×2).
8. Industries We Serve — dark section, 12 industry pills.
9. Contact — enquiry form (Name, Company, Email, Phone, Service Interest, Message) + info panel with phone, email, website, Pune address; gold "Send Enquiry".
10. Footer — wordmark, tagline, quick links, contact, copyright.

## Interaction
- Sticky nav: transparent over hero, solid navy on scroll; active-section highlight via scroll observer; smooth anchor scrolling; mobile hamburger sheet.
- Lightweight fade-up entrance animations on scroll (IntersectionObserver + CSS), respecting reduced motion.
- Tel/mailto links live; all CTAs scroll to contact.

## Technical notes
- Everything lives in `src/routes/index.tsx` (replacing the placeholder) with section components under `src/components/sections/`, plus shared data in `src/lib/site-content.ts`.
- Route-level `head()` with Sapidity-specific title, description, OG/Twitter tags, plus Organization JSON-LD (address, phone, email).
- Hero route/map graphic generated as an illustration asset; service icons from lucide-react.
- Contact form is static (no backend): on submit it composes a prefilled `mailto:sales@sapidity.in` enquiry with client-side validation and a success toast. If you'd rather store enquiries in a database and get them in a dashboard, that needs Lovable Cloud — say the word and I'll add it.
- Responsive mobile-first, WCAG AA contrast, semantic HTML, single H1.
