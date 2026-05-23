---
name: Sanctuary Hearth
colors:
  surface: '#fff8f5'
  surface-dim: '#ecd6c6'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1e8'
  surface-container: '#ffeadb'
  surface-container-high: '#fbe4d3'
  surface-container-highest: '#f5dece'
  on-surface: '#25190f'
  on-surface-variant: '#504440'
  inverse-surface: '#3b2e23'
  inverse-on-surface: '#ffeee1'
  outline: '#827470'
  outline-variant: '#d3c3be'
  surface-tint: '#74584e'
  primary: '#090100'
  on-primary: '#ffffff'
  primary-container: '#2c1810'
  on-primary-container: '#9e7e73'
  inverse-primary: '#e3bfb2'
  secondary: '#5f5e5b'
  on-secondary: '#ffffff'
  secondary-container: '#e5e2dd'
  on-secondary-container: '#656461'
  tertiary: '#060300'
  on-tertiary: '#ffffff'
  tertiary-container: '#291b00'
  on-tertiary-container: '#ad7d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbce'
  primary-fixed-dim: '#e3bfb2'
  on-primary-fixed: '#2a170f'
  on-primary-fixed-variant: '#5a4137'
  secondary-fixed: '#e5e2dd'
  secondary-fixed-dim: '#c8c6c2'
  on-secondary-fixed: '#1c1c19'
  on-secondary-fixed-variant: '#474743'
  tertiary-fixed: '#ffdea6'
  tertiary-fixed-dim: '#f7bd48'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#5d4200'
  background: '#fff8f5'
  on-background: '#25190f'
  surface-variant: '#f5dece'
  parchment: '#FAF7F2'
  dark-oak: '#2C1810'
  brass: '#B8860B'
  terracotta: '#7B2D3B'
  olive: '#556B2F'
  shabbat-navy: '#0A1628'
  shabbat-gold: '#D4AF37'
  fast-grey: '#EDEBE8'
typography:
  display-hebrew:
    fontFamily: Frank Ruhl Libre
    fontSize: 120px
    fontWeight: '700'
    lineHeight: 140px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Frank Ruhl Libre
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 84px
  headline-lg-mobile:
    fontFamily: Frank Ruhl Libre
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
  headline-md:
    fontFamily: Noto Serif Hebrew
    fontSize: 48px
    fontWeight: '500'
    lineHeight: 56px
  body-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 40px
  zmanim-number:
    fontFamily: Rubik
    fontSize: 42px
    fontWeight: '400'
    lineHeight: 42px
    letterSpacing: 0.05em
  label-caps:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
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
  margin-page: 5vw
  gutter: 3vw
  panel-padding: 2.5rem
---

## Brand & Style

This design system is built on the concept of "The Living Library"—a digital extension of a warm, well-loved home synagogue. The personality is **reverent, domestic, and authoritative**, moving away from the cold efficiency of public signage toward the tactile comfort of a private study. It prioritizes the "Siddur-Modernism" aesthetic, treating the screen as a piece of liturgical furniture rather than a piece of hardware.

The visual style is **Tactile Minimalism**. It leverages high-quality typography and natural textures to create depth, avoiding heavy shadows in favor of material honesty. The interface feels like a beautifully typeset page of heavy parchment, illuminated by soft ambient light. During Shabbat and Yom Tov, the system transitions into a **Rich Tonal** mode, signaling a shift from the mundane to the sacred through deep, immersive colors and golden accents.

## Colors

The palette is rooted in natural, organic pigments found in traditional Jewish spaces: old paper, dark wood, aged metal, and earth.

- **Primary (Dark Oak):** Used for all high-priority Hebrew text and structural dividers. It provides the "ink" on the page.
- **Secondary (Parchment):** The foundation. This is a warm, off-white background that reduces eye strain and provides a soft, residential feel.
- **Tertiary (Brass):** Reserved for headers, decorative "Atzei Chaim" (Torah finials), and highlights that require authority without aggression.
- **Neutral (Warm Grey):** Used for English translations, labels, and secondary information to maintain a clear hierarchy.

**Atmospheric Modes:**
- **Weekday (Default):** Parchment and Dark Oak.
- **Shabbat/Yom Tov:** A 30-second crossfade to Deep Navy (#0A1628) with Gold (#D4AF37) text. This mode should feel like a candlelit room at night.
- **Fast Days:** A muted, desaturated palette using Fast Grey (#EDEBE8) and Terracotta (#7B2D3B) to evoke a somber, reflective mood.

## Typography

The typography system prioritizes readability from a distance (5+ meters). It creates a bilingual hierarchy where Hebrew is the primary visual driver, supported by clean, modern numbers and English labels.

- **Hebrew Display:** Use **Frank Ruhl Libre** for Parsha names and main titles. It carries the weight and dignity of a printed Tanakh.
- **Numbers:** Use **Rubik** specifically for its tabular figures. This ensures that time columns in Zmanim tables align perfectly, preventing visual "jittering" as minutes change.
- **English/Secondary Labels:** Use **Inter** for translations and metadata. It provides a functional contrast to the ornate serifs.

**Scale Philosophy:**
Primary headers must be large enough to be legible from the back of the Sanctuary. Ensure all "Next Zman" countdowns use the `zmanim-number` style for maximum clarity.

## Layout & Spacing

The layout is a **Fixed structural grid** based on traditional editorial design. It divides the screen into functional zones that mimic the columns of a scroll or an open book.

- **Landscape Layout (1080p):**
  - **Left Panel (55%):** Focuses on the "Narrative" (Parsha, Tefillah notes, Holiday info).
  - **Right Panel (45%):** Focuses on the "Data" (Zmanim tables, countdowns).
  - **Top/Bottom Bars:** Reserved for the current time, location, and a persistent "Next Zman" ticker.

**Spacing Rhythm:**
Use a base 8px unit, but prioritize viewport-relative spacing (`vw` and `vh`) to ensure the design scales across 55", 65", and 75" screens without losing its domestic proportions. Maintain generous margins (5vw) to prevent the UI from feeling "crowded" by the physical frame of the monitor.

## Elevation & Depth

This design system rejects digital shadows in favor of **Tonal Layers** and **Tactile Textures**.

- **Surface Strategy:** The UI is composed of two primary layers. The "Base Layer" is the parchment texture. The "Placard Layer" is a slightly lighter or darker tone used to group related information (e.g., the Zmanim table).
- **Texture:** Apply an extremely low-opacity SVG noise overlay to the entire background. This mimics the grain of paper and serves a technical purpose: preventing screen burn-in on stationary displays.
- **Dividers:** Use thin (1px) horizontal lines in the 'Brass' color or decorative SVG "flourishes" to separate sections. Avoid 3D bevels or drop shadows.

## Shapes

The shape language is **Soft and Architectural**. 

Elements should feel like they were cut from paper or carved from wood. We use subtle 4px (Soft) corner radii for status indicators and chips to keep them from feeling too modern/app-like. Larger containers (cards) should remain sharp or use very minimal rounding to maintain the "placard" aesthetic.

**Decorative Accents:**
Integrate traditional shapes like the arch (representing the Aron Kodesh) for top-level headers and the "Atzei Chaim" (Torah finials) as bookends for the Parsha name.

## Components

- **Zmanim Table:** Use the `zmanim-number` typography. Rows should have an alternating background of 2% opacity 'Dark Oak' to aid horizontal scanning. The "Current Zman" should be highlighted with a thin 'Brass' border.
- **Status Chips (Tachanun/Omer):** Use the `label-caps` style inside a `rounded-sm` container. Use the 'Olive' color for positive/neutral status and 'Terracotta' for alerts.
- **Primary Buttons:** If interactive, buttons should be "Ghost" style with a 'Brass' border and `headline-md` weight text.
- **Candle Lighting Indicator:** A stylized SVG of two flames that features a barely perceptible 4-second "breathing" pulse in opacity.
- **Countdowns:** The "Next Zman" countdown should use the largest possible typography within the footer, pulsing slowly when fewer than 5 minutes remain.
- **Information Cards:** Cards use a `1px` border of 'Brass' (30% opacity) and no shadow. The background should be a flat color slightly offset from the main parchment.