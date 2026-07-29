# i-Tutor

Single-page marketing site for **i-Tutor**, a private academic tutoring brand offering international-curriculum learning for elementary and middle-school students in Indonesia.

Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Bilingual (Bahasa Indonesia / English), fully responsive (phone/tablet/desktop share a single breakpoint at `md`, so tablets get the desktop composition rather than a stretched mobile layout), and built around a signature interactive "Find Your Learning Path" feature plus an interactive six-character mascot crew.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Status: pre-launch placeholder content

This project was scaffolded ahead of final brand assets and business details. The following must be supplied in `src/data/` before production launch — see each file for the exact field:

- **`contact.ts`** — WhatsApp number, business email, address, Google Maps embed URL, social handles
- **`team.ts`** — real tutor names, photos, bios (currently placeholder entries)
- **`testimonials.ts`** — real client testimonials (currently empty; section auto-hides until populated)
- **`packages.ts`** — confirmed package names, inclusions, and prices
- Real mascot artwork (transparent cutouts) and the logo as a proper SVG, to replace the current placeholder illustrations

Toggle `showDraftContent` in `src/data/config.ts` to `false` once verified content is in place, so unverified sections hide automatically instead of showing draft placeholders.
