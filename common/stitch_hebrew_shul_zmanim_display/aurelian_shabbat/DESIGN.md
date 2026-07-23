---
name: Aurelian Shabbat
colors:
  surface: '#18120d'
  surface-dim: '#18120d'
  surface-bright: '#3f3832'
  surface-container-lowest: '#130d08'
  surface-container-low: '#211a15'
  surface-container: '#251e19'
  surface-container-high: '#302923'
  surface-container-highest: '#3b332d'
  on-surface: '#ede0d7'
  on-surface-variant: '#d0c5b2'
  inverse-surface: '#ede0d7'
  inverse-on-surface: '#362f29'
  outline: '#98907e'
  outline-variant: '#4d4637'
  surface-tint: '#e5c367'
  primary: '#fff5e3'
  on-primary: '#3d2e00'
  primary-container: '#f9d678'
  on-primary-container: '#755b03'
  inverse-primary: '#745b03'
  secondary: '#f1bf5f'
  on-secondary: '#412d00'
  secondary-container: '#855f00'
  on-secondary-container: '#ffe0ad'
  tertiary: '#fff4ed'
  on-tertiary: '#412c18'
  tertiary-container: '#f6d3b6'
  on-tertiary-container: '#735a43'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe08e'
  primary-fixed-dim: '#e5c367'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#584400'
  secondary-fixed: '#ffdea7'
  secondary-fixed-dim: '#f1bf5f'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5e4200'
  tertiary-fixed: '#ffdcbf'
  tertiary-fixed-dim: '#e2c0a4'
  on-tertiary-fixed: '#291806'
  on-tertiary-fixed-variant: '#59422d'
  background: '#18120d'
  on-background: '#ede0d7'
  surface-variant: '#3b332d'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Work Sans
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-desktop: 64px
  container-padding-mobile: 24px
  gutter: 24px
  section-gap: 80px
---

## Brand & Style
The design system is centered on a "Festive Golden" aesthetic tailored for the observant and communal atmosphere of Shabbat. It aims to evoke a sense of warmth, reverence, and premium celebration through a high-contrast, dark-mode foundation.

The style is a fusion of **Modern Minimalism** and **Tactile Luxury**. It utilizes deep, bronze-toned backgrounds to provide a grounded, high-visibility canvas for "glowing" gold interactive elements. The interface must be legible from a distance, favoring large-scale typography and iconic clarity to serve as a digital centerpiece in a hall or communal setting. The emotional response should be one of "Sanctity through Light"—sophisticated, welcoming, and undeniably festive.

## Colors
This design system utilizes a specialized "Golden Hour" palette designed for extreme legibility in low-light environments.

- **Primary (Candlelight Gold):** Used for active states, primary buttons, and critical status icons. It is a high-luminance gold that ensures visibility from across a room.
- **Secondary (Burnished Bronze):** Used for accents, borders, and secondary iconography. It provides depth and a metallic luster without competing with the primary actions.
- **Tertiary (Deep Amber):** A structural color used for container backgrounds and subtle hover states.
- **Neutral (Midnight Espresso):** The core background color. A deep, rich brown that offers a softer, warmer alternative to pure black or charcoal, enhancing the "golden" glow of the UI.
- **Text:** Headings use the Primary Gold. Body text uses a high-contrast off-white (#F5F0E6) to maintain readability against the dark background.

## Typography
The typography strategy balances editorial elegance with functional clarity. 

- **Headlines:** Use **Playfair Display**. Its high-contrast serifs evoke a traditional, literary feel suitable for liturgical or celebratory content. Use "Display" sizes for large hall screens to ensure the "Golden" treatment feels premium.
- **Body:** Use **Work Sans**. This provides a sturdy, reliable grotesque that remains legible even when rendered in gold or light amber on dark backgrounds.
- **Labels:** Use **Space Grotesk**. Its geometric and slightly technical nature adds a contemporary edge to the system, ensuring metadata and small labels are distinct from body text.

## Layout & Spacing
The layout follows a **Fluid Grid** model with generous "breathing room" to emphasize the premium nature of the content.

- **Desktop/Hall Screen:** 12-column grid. Elements should favor centered compositions with wide margins (64px+) to prevent the eye from straining at the edges of large displays.
- **Spacing Rhythm:** Based on an 8px base unit. Gaps between related items use 24px, while major sections are separated by 80px to create clear visual chapters.
- **Mobile:** 4-column grid with 24px margins. Typography scales down, but remains larger than standard apps to maintain the "glanceable" requirement.

## Elevation & Depth
Elevation in the design system is achieved through **Tonal Layering and Glows** rather than traditional shadows.

- **Base Layer:** The Neutral background (#1A140F).
- **Elevated Surfaces:** Use the Tertiary Deep Amber (#432E1A) with a thin 1px border of Burnished Bronze (#B5892F) at 30% opacity.
- **Glow Effects:** Primary interactive elements (like the current Tefillah or active timer) utilize an "Ambient Glow"—a subtle drop shadow with a spread of 20px, color-matched to the Primary Gold at 15% opacity. This creates a "halo" effect around critical information.
- **Glassmorphism:** Use sparingly for overlays. A backdrop-blur of 12px with a 10% Gold tint creates a "frosted amber" effect for modals.

## Shapes
The shape language is **Soft (1)**, balancing traditional formality with modern accessibility. 

- **Corners:** Standard buttons and cards use a 4px (0.25rem) radius. This "architectural" sharpness maintains a sense of structure and importance.
- **Containers:** Larger section containers use a 12px (0.75rem) radius to feel more approachable.
- **Iconography:** Icons should feature medium stroke weights (1.5px - 2px) to ensure the golden color has enough surface area to "pop" against the dark background.

## Components
- **Buttons:** Primary buttons are filled with the Primary Gold (#F9D678) with black text for maximum contrast. Secondary buttons use a "Gold Ghost" style—Gold outline with Gold text.
- **Cards:** Cards use the Deep Amber surface with a top-accent border in Primary Gold (2px thick) to denote active or "now" status.
- **Chips/Badges:** Small, pill-shaped elements with Burnished Bronze backgrounds and gold text, used for categories like "Shacharit" or "Mincha."
- **Input Fields:** Darker than the background with a 1px Gold bottom-border that glows when focused.
- **Lists:** Items are separated by subtle bronze dividers (10% opacity). Large-scale typography is used for list headers to ensure visibility across the hall.
- **Shabbat Clock/Timers:** A bespoke component featuring the thickest weight of Playfair Display in Primary Gold, often accompanied by an outer "aura" glow to signify urgency or current status.