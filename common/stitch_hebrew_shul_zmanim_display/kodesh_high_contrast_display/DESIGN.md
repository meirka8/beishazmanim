---
name: Kodesh High-Contrast Display
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#d0c6ab'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#999077'
  outline-variant: '#4d4732'
  surface-tint: '#e9c400'
  primary: '#fff6df'
  on-primary: '#3a3000'
  primary-container: '#ffd700'
  on-primary-container: '#705e00'
  inverse-primary: '#705d00'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#f8f5ff'
  on-tertiary: '#1b247f'
  tertiary-container: '#d5d7ff'
  on-tertiary-container: '#4d56b0'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe16d'
  primary-fixed-dim: '#e9c400'
  on-primary-fixed: '#221b00'
  on-primary-fixed-variant: '#544600'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e0e0ff'
  tertiary-fixed-dim: '#bdc2ff'
  on-tertiary-fixed: '#000767'
  on-tertiary-fixed-variant: '#343d96'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  display-time:
    fontFamily: Archivo Narrow
    fontSize: 120px
    fontWeight: '700'
    lineHeight: 110px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Archivo Narrow
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
  headline-md:
    fontFamily: Archivo Narrow
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  label-bold:
    fontFamily: IBM Plex Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  margin-page: 4rem
  gutter-grid: 2rem
  card-padding: 2.5rem
  stack-gap: 1.5rem
---

## Brand & Style

The design system is engineered for maximum legibility in communal environments, specifically tailored for Shul wall displays and digital signage. The brand personality is authoritative, sacred, and functional. It prioritizes utility and clarity, ensuring that elderly congregants or those standing at the back of a large hall can identify prayer times (Zmanim) at a glance.

The aesthetic follows a **High-Contrast / Bold** movement with a "Modern-Ecclesiastical" lean. It utilizes a deep, dark canvas to prevent glare and light pollution in a prayer space, accented by luminous gold to signify the sanctity of the information. The visual language is structured, dense, and unapologetically focused on temporal precision.

## Colors

This design system uses a strict palette optimized for high-lumen digital displays.

- **Primary (Gold):** Used for the current Zman, critical headers, and primary icons. It evokes the "Ner Tamid" and ensures the most important information commands the eye.
- **Secondary (White):** Used for secondary time values and labels to provide maximum contrast against the dark background.
- **Tertiary (Midnight Blue):** Used for subtle card backgrounds or sectional containers to provide depth without sacrificing the "True Black" feel.
- **Neutral (Deep Black):** The base background color to minimize light bleed and maximize the perceived brightness of the text.

## Typography

The typography is optimized for Hebrew characters, prioritizing horizontal economy and vertical impact. 

- **Display & Headlines:** Use **Archivo Narrow** (or a Hebrew equivalent like *Heebo* or *Assistant*) for its condensed nature, allowing long Hebrew phrases (e.g., "משיב הרוח ומוריד הגשם") to fit on a single line at large scales.
- **Secondary Text:** Use **IBM Plex Sans** for its technical precision and readability in lower-priority labels.
- **Language Rule:** All text is Hebrew-only. Numbers (times) should remain large and bold. Use the 24-hour format or very clear AM/PM indicators if necessary, though 24-hour is preferred for brevity.

## Layout & Spacing

The layout utilizes a **Fixed Grid** model to ensure content never feels "lost" on ultra-wide or high-resolution TV screens. 

- **The Grid:** A 12-column grid with generous 2rem gutters. 
- **Zmanim Cards:** Typically span 3, 4, or 6 columns depending on the information density (e.g., a "Main Minyan" card spans 6, while "Daily Zmanim" items span 3).
- **Margins:** A massive 4rem (64px) outer margin acts as a "frame," ensuring content isn't cut off by screen bezels or TV overscan.
- **Rhythm:** Vertical spacing is tight between a label and its time, but loose between different prayer categories to prevent visual clutter.

## Elevation & Depth

To maintain high visibility, the design system avoids soft shadows and blurs which can cause "fuzziness" on low-quality displays or when viewed from an angle.

- **Tonal Layers:** Depth is achieved through color alone. The base is `#0A0A0C`. Container elements use a slightly lighter `#16161D` or the Tertiary Navy.
- **Bold Borders:** Active or current prayer times are highlighted with a 4px solid Primary Gold border. 
- **Flatness:** Avoid all skeuomorphism. Elements should feel like light emitting from a void, not physical objects.

## Shapes

The design system uses **Soft** shapes. A 0.25rem (4px) corner radius is applied to cards and containers. This slight rounding provides a professional finish without appearing too "playful" or consumer-oriented, maintaining the architectural and formal feel required for a Shul.

## Components

- **Zmanim Cards:** High-contrast blocks featuring a large white time (Display size) and a bold gold Hebrew label. 
- **Active Indicator:** A pulsating gold dot or a thick left-border indicates the "Current Zman."
- **Icons:** Use heavy-weight, filled icons for Sun (Sunrise/Netz), Moon (Tzeit), Candles (Shabbat/Yom Tov), and a stylized geometric Flame (Yahrzeit/Candle lighting). Icons should be at least 64px in size.
- **Progress Bars:** A thin gold bar showing the progress of the current Halachic hour or the time remaining until the next Tefillah.
- **Header/Footer:** The header displays the current Hebrew date and Parasha in Gold. The footer is reserved for rotating community announcements in high-contrast white.
- **Lists:** Clean, horizontal rows with a divider line (1px, 20% opacity white) to guide the eye across from the Zman name to the time.