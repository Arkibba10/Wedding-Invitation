# Afsara Tasnim Roza & Forhad Siddique Rajon — A Bengali Wedding Invitation

An immersive, single-page digital wedding invitation: maroon drapes part to reveal an
ivory card, two illustrated birds take flight, and the celebration unfolds through a
scroll-driven story — grand name reveal, traditional invitation message, wedding
details, the celebration venue and a cinematic closing.

Built with **React 19 + Vite + TypeScript + Tailwind CSS v4 + GSAP (ScrollTrigger)**.
Every illustration is hand-drawn SVG (no stock photos, emoji or external image URLs).

## Editing the wedding details

All personal information lives in one file: **`src/config/wedding.ts`**.

| Field | Purpose | When `null` / empty |
| --- | --- | --- |
| `brideName`, `groomName` | Names used everywhere (opening card, hero, closing, monogram, header) | — |
| `familyMessage` | Line on the opening card & message panel | — |
| `invitationMessage` | Traditional invitation paragraph | — |
| `invitationEyebrow`, `invitationLead` | Copy above the names on the opening card | — |
| `closingLine`, `closingSignoff` | Closing headline & sign-off | — |
| `weddingDate` | ISO 8601 date or date-time (`"2027-02-12"` or `"2027-02-12T18:30:00+06:00"`) | Date & Day show `TO BE ANNOUNCED`; the countdown stays dormant |
| `weddingTime` | Free text, e.g. `"6:30 PM onwards"` | Shows `TO BE ANNOUNCED` |
| `venueName`, `venueAddress` | Venue details panel and celebration section | Placeholder copy and illustration |
| `venueDirections` | Optional directions line | Hidden |
| `venuePhotoUrl` | Optional `https://` photo replacing the mandap illustration | Illustration is shown |
| `googleMapsUrl` | Full `https://` maps link | Map button is hidden until a venue **and** a valid link exist |
| `googleMapsEmbedUrl` | Full `https://` Google Maps embed link | Live map preview is hidden |
| `rsvpContact` | Phone number or email | Shows “RSVP details will be shared soon.” |

Notes:

- **The countdown activates only when `weddingDate` parses to a valid future date.**
  Date-only strings are treated as local noon so the weekday reads correctly in every
  timezone. The weekday is derived from the date — never hard-coded.
- **Google Maps stays hidden** until both a venue (name or address) and a valid
  `googleMapsUrl` are supplied. The live map preview additionally requires
  `googleMapsEmbedUrl`.
- Full names appear only on the landing name-reveal section; the header, footer,
  opening card, closing and preloader use the call names (`Roza & Rajon`).
- Nothing is fabricated: every unconfirmed field renders a graceful
  “to be announced” state.

## Experience

1. **Opening gate** — full-screen ivory backdrop, folded maroon curtains with gold trim
   and tassels, a scalloped valance, hanging floral torans and bunches, two illustrated
   birds that fly in and settle on flowering perches, an ivory invitation card with
   alpana-inspired corner ornaments, a gold frame that draws itself, a travelling glint
   and a sheen sweep, plus an **Open Invitation** button.
2. **Opening the invitation** — the card unfolds in 3D, the birds take flight, the drapes
   sweep apart and the page behind is revealed as the hero begins its own animation.
3. **Grand name reveal** — full-screen hero with masked letter-by-letter calligraphy,
   a watercolor wash, a slender gold-foil floral arch, a Bengali seal, drawn flourishes,
   toran, drifting sprigs, gold dust and parallax. The full names appear only here.
4. **Invitation message** — deep-wine interlude with an arched panel, warm brass glow,
   gold dust, traditional copy with a word-by-word reveal and drawn gold-foil dividers.
5. **Wedding details** — illustrated panel with individually staggered fields, drawn
   divider, conditional countdown, RSVP line and corner ornaments.
6. **The Celebration** — illustrated mandap placeholder whose pieces assemble on scroll
   (arch, pillars, drapes, canopy, garlands, lanterns, kalash, plants), with venue
   name / address / directions / map button / keepsake-framed Google Maps preview with
   antique tint / optional photo when configured.
7. **Closing** — “Two hearts. One beautiful journey.” with stage drapes, a drawn gold
   frame, birds on a branch, blooming corner florals, a petal flurry and
   “With love, Roza & Rajon”, plus a replay button.

## Motion & accessibility

- `prefers-reduced-motion` is honoured everywhere: the gate renders statically, scroll
  animations are skipped, petals are removed and CSS loops are disabled. All content
  remains visible and the invitation still opens.
- Petals are drawn on a single canvas, capped at 8 / 14 / 22 by viewport width, paused
  when the tab is hidden, and skipped entirely for reduced motion.
- The page behind the gate is `inert` while the invitation is closed; the gate is a
  labelled modal dialog and the CTA receives focus once revealed.
- Ambient loops (toran sway, mandala rotation, floating sprigs) run at very low cost and
  are disabled under reduced motion.
- Fonts are self-hosted via `@fontsource` (Cormorant Garamond, Pinyon Script, Jost,
  Noto Serif Bengali) — no external requests at runtime.

## Project structure

```
src/
  config/wedding.ts          ← all editable wedding information
  lib/                       gsap setup, date/format helpers, geometry, cn
  hooks/                     usePrefersReducedMotion, useFontsReady
  components/
    OpeningGate.tsx          curtains, valance, toran, card, birds, open sequence
    Preloader.tsx            ivory font-loading curtain
    SiteHeader.tsx           fixed header with replay
    ScrollProgress.tsx       hairline progress bar
    SiteFooter.tsx
    decor/
      primitives.tsx         alpana mandala, lotus, blooms, jasmine, conch, florals…
      Toran.tsx              garlands, valance, hanging bunches
      Bird.tsx               bird, perch, bird scenes
      Mandap.tsx             illustrated celebration stage
      GoldDivider.tsx        drawn ornamental divider
      PetalField.tsx         canvas petals
      FloatingPetals.tsx     CSS petals for the opening card
  sections/
    NameReveal.tsx
    InvitationMessage.tsx
    WeddingDetails.tsx
    VenueSection.tsx
    ClosingSection.tsx
  App.tsx
```

## Scripts

```bash
npm install
npm run dev      # local development
npm run build    # production build
npm run preview  # preview the production build
npm run lint
```
