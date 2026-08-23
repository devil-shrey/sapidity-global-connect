# Sapidity — Visual Refresh (Black + Gold, Bento)

Same content, bolder look. Nothing in the corporate copy changes — only the design system, header, and section compositions.

## Header matches the logo

The logo mark's background is pure black (#0d0d0d), so the sticky header becomes true black instead of navy. Transparent over the hero (which also starts black), then solid black with a thin gold hairline and blur once scrolled. Nav type in Barlow uppercase with letter-spacing; active link marked by a gold underline.

## New design direction

- **Palette (duotone):** black `#0d0d0d` for header, hero and feature bands; deep navy `#0b1c2d` for secondary dark sections so the page still reads as layered; gold `#d4a017` for accents, rules and CTAs; cream `#f8f5f0` for light sections and body text on dark. Mode accents (sea/air/rail/road) stay but get desaturated so gold stays the only loud color.
- **Typography:** Bebas Neue for headings — huge, tight, uppercase, with gold-rule eyebrows. Barlow for body and UI. Loaded via a font `<link>` in the root route.
- **Texture:** subtle gold grain/route-line overlay on dark bands, thin 1px gold dividers, high contrast between black and cream sections instead of an all-cream page.

## Layout changes (bento)

1. **Hero** — full-bleed black, oversized Bebas headline, route graphic pushed to a masked right-side panel, stats as a 4-up bento strip that overlaps the section edge.
2. **About** — asymmetric bento: large story tile + stacked Mission / Vision tiles + a gold "Our Promise" tile; objectives as compact icon rows.
3. **Core Values** — 5 tiles in a staggered bento row, one tile promoted to double width.
4. **Services (8)** — bento grid with mixed tile sizes: two large hero services, six compact tiles, numbered 01–08 in Bebas.
5. **Capabilities** — one dark bento block per mode (Sea/Air/Rail/Road) with the mode letter as an oversized watermark; "What's Included" and "Key Benefits" side by side.
6. **Specialized Services** — 2×2 large bento tiles with hover gold fill.
7. **Why Choose Sapidity** — 6 tiles, alternating black and cream for a checkerboard feel.
8. **Industries** — navy band, pills kept but restyled to squared gold-outline chips.
9. **Contact** — split bento: form tile on cream, black info tile with phone/email/address and a gold CTA.
10. **Footer** — black, oversized SAPIDITY wordmark, gold hairline, links in 3 columns.

Fade-up reveals stay, with slightly longer travel and staggered delays per bento tile; reduced-motion still respected.

## Technical notes

- Rewrite tokens in `src/styles.css`: add `--black`, retune `--navy`, `--gold`, `--cream`, and set `--font-display: "Bebas Neue"` / `--font-sans: "Barlow"` under `@theme inline`. No hardcoded colors in components.
- Swap the Inter `<link>` in `src/routes/__root.tsx` for Bebas Neue + Barlow.
- Update each file under `src/components/sections/` plus `site-nav.tsx`, `logo.tsx`, `section-heading.tsx` for the new type scale and bento grids.
- `src/lib/site-content.ts` untouched — all copy stays exactly as-is.
- Contact form remains mailto-based; SEO head and JSON-LD unchanged.
