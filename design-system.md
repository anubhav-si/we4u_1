# we4u design system

## Reference observations
Inspected https://margdarshakagency.in/ on 23 December 2026 using the browser. The desktop hero uses centered branding, a large headline, paired pill actions, fine line decoration and a warm ivory background. The page uses a dark ticker, oversized editorial statements, stacked pastel service panels, compact uppercase monospaced labels, white work cards, accordions and a dark closing panel. The reference uses a mascot and moving elements. we4u uses original line decoration and restrained transitions instead.

Computed browser values included body rgb(250,247,242) (#FAF7F2), heading text rgb(17,19,21) (#111315), hero button #111315, service panel backgrounds #CFE1F2, #F4D2C9, #F2DEC2 and #C9E2D4. Hero h1 was Plus Jakarta Sans 900 at 96px, h2 800 at 36px. Methodology heading was 700 at 104px. Service panels had 40px radii, 48px inner padding and shadow 0 24px 48px -8px rgba(0,0,0,.25). Reference section padding observed at 112px 48px. Mono labels used JetBrains Mono. Mobile and tablet viewports were inspected with browser overrides; screenshot capture showed clipping in the inspection surface, so precise breakpoint behavior could not be established. No exact accent color is claimed from the reference.

## we4u tokens
CSS variables in globals.css define the palette, typography, spacing, radii and shadows. The ivory and ink follow observed reference colors. The four pastel panels reuse the observed palette. A darker rust accent is selected for readable action details. Use ink on pastels and white on ink. Devanagari fallback fonts support Hindi and Marathi.

## Typography
Use Plus Jakarta Sans for Latin, Noto Sans Devanagari for Devanagari, and a monospace face for short labels. Fluid display headings scale from 44px to 96px. Body text starts at 18px. Section headings scale from 32px to 64px. Keep line lengths comfortable.

## Layout
Use a 1280px maximum content width, fluid gutters and generous 64–112px section spacing. Spacing tokens follow 4, 8, 12, 16, 24, 32, 48, 64 and 96px. Panels use 24–40px radii, smaller controls use 12px or pills. Buttons have primary ink and secondary light variants. Service panels use pastel surfaces, a two-column content layout and a restrained shadow. Footer and final call to action use a dark surface.

## Responsive and motion
Start with one column. Use 768px and 1024px breakpoints for split layouts and desktop navigation. Controls have generous touch targets. Hover and focus feedback uses short transitions. Respect reduced motion and avoid continuous motion. Keep all content available without animation.

