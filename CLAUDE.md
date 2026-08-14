@AGENTS.md

# MXM Global (Pvt) Ltd Website

Next.js (App Router), TypeScript, Tailwind CSS.

## Typography

- **Figtree** — primary font, used for all body copy and UI text. Weights: 400, 500, 600, 700.
- **Roboto Mono** — reserved for identifiers only: the CIN (Company Identification Number) and phone numbers. Do not use it for general text.

## Breakpoints

Three breakpoints only:

- **1440** — desktop
- **834** — tablet
- **390** — mobile

## Page sections

The site is organized into five sections, in order:

1. Hero
2. What we do
3. Business units
4. Leadership
5. Contact

## Styling rules

- Always use Tailwind utility classes. Never use inline `style` attributes or ad-hoc CSS.
- Any animation must respect `prefers-reduced-motion` (e.g. via Tailwind's `motion-reduce:` variant or a matching media query) and provide a non-animated fallback.
