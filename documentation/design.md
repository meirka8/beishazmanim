# Shul Infoscreen — Design Document

_Compiled with the meticulousness of a gabbai who checks the Torah reading three times before Shabbos._

---

## 1. Purpose & Scope

A single-page web application designed to run full-screen on a wall-mounted display (TV, monitor, tablet, or projector) in a synagogue. It shows, at a glance, everything a mispalel needs to know when they walk through the door:

- What day is it — in the Jewish calendar?
- What is the weekly parsha?
- What are today's zmanim?
- Are there special tefillah additions, omissions, or changes today?
- Are we in a special calendrical period (Omer, Chol HaMoed, the Three Weeks, etc.)?
- Is Shabbos or Yom Tov approaching or currently active?

The application must be **completely autonomous** — no manual input, no daily maintenance by the gabbai. It wakes up, fetches what it needs, and displays the correct information 365 (or 385) days a year.

---

## 2. Data Sources & Architecture

### 2.1 Primary Engine: `@hebcal/core` (client-side)

The npm package `@hebcal/core` is the gold standard open-source Jewish calendar library. It computes entirely client-side:

- Hebrew date (day, month, year)
- Weekly parsha (including double parshiyos and special readings)
- All holidays (major, minor, modern, Rosh Chodesh)
- Candle lighting & havdalah times (given latitude/longitude/elevation/timezone)
- Omer count
- Daf Yomi (optional)
- Molad
- Zmanim (via `@hebcal/core` Zmanim class — sunrise, sunset, chatzos, sha'ah zmanis, etc.)
- Shabbos Mevarchim

This runs entirely in the browser — no server needed. This is critical for a synagogue screen that should work even with intermittent internet.

### 2.2 Secondary/Verification Source: Chabad.org Zmanim RSS

The Chabad.org RSS feed at:

```
https://www.chabad.org/tools/rss/zmanim.xml?locationId={ID}&locationType=1&bDef=0&before=30
```

Provides authoritative zmanim per Chabad minhag (Alter Rebbe's zmanim). The app will:

1. Compute zmanim locally via `@hebcal/core` as the always-available baseline.
2. Fetch Chabad.org RSS once daily (or on load) for comparison/override if the shul follows Chabad zmanim.
3. Fall back gracefully to local computation if the RSS feed is unreachable.

**Feed structure** (observed from live fetch):

- Channel-level: `<hebrew_date>`, `<english_date>`, `<title>` (contains location + date)
- Items: One `<item>` per zman. The `<title>` field has format: `"Zman Name - HH:MM AM/PM -- (M/D/YYYY)"`. The `<category>` field has just the time.
- Zmanim provided: Alot, Misheyakir, Hanetz, Latest Shema, Latest Shacharit, Chatzot Hayom, Mincha Gedolah, Mincha Ketanah, Plag HaMincha, Candle Lighting (Fridays/Erev Yom Tov), Sunset, Tzeit Hakochavim, Chatzot HaLailah, Sha'ah Zmanit.

### 2.3 Hebcal REST API (supplementary)

For data not easily derived client-side (e.g., Shabbat end time with Rabbeinu Tam), the Hebcal REST API can be queried:

- **Calendar API**: `https://www.hebcal.com/hebcal?v=1&cfg=json&...`
- **Zmanim API**: `https://www.hebcal.com/zmanim?cfg=json&...`
- No API key required. Rate limit: 90 req/10s (generous for an infoscreen that queries once daily).

### 2.4 Configuration

A `config.json` (or admin panel, see §8) stores:

```jsonc
{
  "location": {
    "name": "כפר חב\"ד",
    "latitude": 31.9867,
    "longitude": 34.8503,
    "elevation": 60,          // meters above sea level
    "timezone": "Asia/Jerusalem",
    "chabadLocationId": 704   // for Chabad.org RSS
  },
  "zmanimSource": "chabad",  // "chabad" | "hebcal" | "both"
  "candleLightingMinutes": 30, // minutes before sunset (18 or 30 or 40)
  "havdalahMinutes": 42,       // Rabbeinu Tam: 72, standard: 42
  "locale": "he",              // "he" | "en" | "he-en" (bilingual)
  "nusach": "chabad",          // affects tefillah notes
  "customMinyanTimes": {       // optional fixed minyan schedule
    "shacharit_weekday": "06:30",
    "shacharit_shabbat": "09:30",
    "mincha": null,            // null = show halachic time only
    "maariv": null
  },
  "theme": "auto"              // "light" | "dark" | "auto" (time-based)
}
```

---

## 3. Halachic Logic Engine

This is the heart of the application and must be **exhaustively correct**. Below is the complete decision tree for tefillah-related information and special-period detection.

### 3.1 Tachanun Rules (Eretz Yisrael / Chabad minhag)

Tachanun is **NOT** said on:

| Condition | Scope | Notes |
|---|---|---|
| Shabbat | Full day | — |
| Yom Tov (incl. 2nd day in chutz la'aretz) | Full day | — |
| Chol HaMoed Pesach & Sukkot | Full day | — |
| Rosh Chodesh | Full day | — |
| Chanukah (25 Kislev – 2/3 Tevet) | Full day | — |
| Purim (14 Adar, 15 Adar / Shushan Purim) | Full day | In walled cities: 15 Adar |
| Purim Katan (14–15 Adar I in leap year) | Full day | — |
| Tu BiShvat (15 Shvat) | Full day | — |
| Lag BaOmer (18 Iyar) | Full day | — |
| Tu B'Av (15 Av) | Full day | — |
| Yom HaAtzmaut (5 Iyar, with shifts) | Full day | Per shul minhag |
| Yom Yerushalayim (28 Iyar) | Full day | Per shul minhag |
| Erev Rosh Hashanah (29 Elul) | Full day | — |
| Erev Yom Kippur (9 Tishrei) | Full day | — |
| 9–13 Tishrei (between YK and Sukkot) | Full day | Chabad: no tachanun |
| Isru Chag (day after YT end) | Full day | — |
| Entire month of Nissan | Full day | — |
| Erev Shavuot (5 Sivan) | Chabad: from 1 Sivan | Per minhag |
| 15–29 Av | Mincha only (Chabad) | — |
| Erev Rosh Chodesh | Mincha only | — |
| Friday at Mincha | Mincha only | — |
| Bris in the shul | Ad-hoc | (Not automated — manual toggle) |

**Implementation**: A function `shouldSayTachanun(hebrewDate, tefillah: 'shacharit' | 'mincha') → { say: boolean, reason?: string }`.

### 3.2 Ya'aleh V'Yavo

Said during Shemoneh Esrei and Birkat HaMazon on:

- Rosh Chodesh
- Chol HaMoed Pesach
- Chol HaMoed Sukkot
- (Mentioned in context on Yom Tov proper, but the entire Amidah is different then)

### 3.3 Al HaNissim

Inserted in Shemoneh Esrei and Birkat HaMazon on:

- Chanukah (25 Kislev through end)
- Purim (14 Adar; 15 Adar in walled cities)

### 3.4 Hallel

| Day | Type |
|---|---|
| Sukkot day 1 | Full Hallel |
| Chol HaMoed Sukkot & Shmini Atzeret/Simchat Torah | Full Hallel |
| Chanukah (all 8 days) | Full Hallel |
| Pesach day 1 | Full Hallel |
| Pesach days 2 (diaspora), Chol HaMoed, 7, 8 | Half Hallel |
| Shavuot | Full Hallel |
| Rosh Chodesh | Half Hallel |
| Yom HaAtzmaut | Per minhag (Full / none) |

### 3.5 Torah Reading Indicator

- **Monday & Thursday**: Regular weekday Torah reading (3 aliyot)
- **Shabbat**: Full parsha (7 aliyot) — display prominently
- **Rosh Chodesh**: Additional reading (Maftir from Pinchas)
- **Fast days**: Special reading (Vayechal at Shacharit and Mincha)
- **Chol HaMoed**: Special readings
- **Chanukah**: Daily readings from Bamidbar

### 3.6 Sefirat HaOmer

- From 2nd night of Pesach (16 Nissan at nightfall) through 49 days to Erev Shavuot.
- Display: Day number + weeks-and-days breakdown.
- Example: `היום שלושה ועשרים יום, שהם שלושה שבועות ושני ימים לעומר`
- Also display the associated sefirah (Chesed she'b'Chesed, etc.) — Chabad/kabbalistic tradition.

### 3.7 Special Periods

| Period | Dates | Display Info |
|---|---|---|
| **Shovavim** | Weeks of Shemot–Mishpatim (leap year: +Terumah–Tetzaveh) | Subtle indicator |
| **Three Weeks** | 17 Tammuz – 9 Av | Banner: mourning customs |
| **Nine Days** | 1–9 Av | Heightened mourning note |
| **Selichot** | From Motzei Shabbat before Rosh Hashanah (min 4 days) | Selichot time display |
| **Aseret Yemei Teshuvah** | 1–10 Tishrei | "HaMelech HaKadosh", "HaMelech HaMishpat" |
| **Chol HaMoed** | Pesach 2–6 Nissan (EY) / Sukkot 16–20 Tishrei (EY) | Day indicator |
| **Chanukah** | 25 Kislev – 2/3 Tevet | Candle count, Al HaNissim |
| **Between Pesach and Shavuot** | 15 Nissan – 6 Sivan | Omer count |
| **Bein HaMetzarim** | 17 Tammuz – 9 Av | Mourning indicator |

### 3.8 Fast Days

| Fast | Date | Notes |
|---|---|---|
| Tzom Gedaliah | 3 Tishrei | Pushed to Sunday if Shabbat |
| Yom Kippur | 10 Tishrei | (Not a "fast" in the regular sense — full YT) |
| 10 Tevet | 10 Tevet | Never pushed |
| Ta'anit Esther | 13 Adar | Pushed forward to Thursday if Shabbat |
| 17 Tammuz | 17 Tammuz | Pushed to Sunday if Shabbat |
| 9 Av | 9 Av | Pushed to Sunday if Shabbat |

On fast days, display: fast start time, fast end time (tzeit hakochavim), and note about Aneinu insertion.

### 3.9 Shabbat-Specific Logic

- **Erev Shabbat (Friday)**: Show candle lighting time prominently, Kabbalat Shabbat note.
- **Shabbat**: Show Shabbat end time (tzeit / Rabbeinu Tam). Hide weekday-only zmanim or grey them out. Show parsha name very prominently. If special Shabbat (Shabbat Shuva, Shira, HaGadol, Zachor, Parah, Shekalim, HaChodesh, Chazon, Nachamu), display it.
- **Mevorchim**: Show upcoming Rosh Chodesh day(s) and molad time.
- **Shabbat Rosh Chodesh / Shabbat Chanukah / Shabbat Chol HaMoed**: Composite display of all relevant info.

### 3.10 Mashiv HaRuach / Morid HaTal & V'Ten Tal/Bracha

| Period | Insert |
|---|---|
| After Shmini Atzeret Musaf – before Pesach day 1 Musaf | Mashiv HaRuach U'Morid HaGeshem |
| After Pesach day 1 Musaf – before Shmini Atzeret Musaf | Morid HaTal (Chabad/Sefard) |
| 7 Cheshvan (EY) – Pesach | V'Ten Tal U'Matar Livracha |
| Pesach – 7 Cheshvan (EY) | V'Ten Bracha |

### 3.11 Birkat Kohanim / Duchening

In Eretz Yisrael: daily (Shacharit, Musaf). Display a note for the Kohanim.
In chutz la'aretz (configurable): only on Yom Tov Musaf.

### 3.12 Av HaRachamim / Tzidkatcha

- **Av HaRachamim**: Omitted on Shabbat if no Tachanun would be said on Monday. Complex rules — tied to upcoming week's character.
- **Tzidkatcha**: Omitted at Shabbat Mincha when Tachanun would not be said the next day, or on special Shabbatot.

### 3.13 LaMenatzeach (Psalm 20)

Omitted at the same times as Tachanun, plus: Erev Shabbat from Mincha, Erev Yom Tov.

---

## 4. Visual Design

### 4.1 Overall Philosophy

The screen should feel like a **beautiful, calm, authoritative placard** — something between a well-typeset siddur page and a modern transit display. It must be:

- **Readable from 3–5 meters** (synagogue hall distance)
- **Non-distracting** during davening — no flashing, no videos, no aggressive color
- **Warm** — befitting a shul, not a hospital
- **Information-dense but not cluttered** — hierarchy through size, weight, and color

### 4.2 Typography

- **Hebrew text**: A high-quality serif Hebrew font — `Frank Ruhl Libre` (Google Fonts) or `David Libre` for a classic Israeli shul feel. Alternatively, `Noto Serif Hebrew` for excellent Unicode coverage.
- **English text** (if bilingual mode): `Inter` or `Source Serif Pro`.
- **Numbers/times**: Tabular (monospaced) numerals for alignment — `Rubik` has excellent Hebrew-compatible tabular figures.
- **Minimum font size on a 1080p display at 3m**: ~28px for secondary info, ~48px for primary, ~72px+ for parsha name.

### 4.3 Color Palette

**Weekday (light theme)**:
- Background: Warm off-white `#FAF7F2` (like aged parchment)
- Primary text: Deep brown-black `#2C1810`
- Accent: Muted gold `#B8860B` (for headers, decorative elements)
- Secondary text: Warm grey `#6B5B4E`
- Highlight/urgency: Deep burgundy `#7B2D3B` (for fast-related alerts)

**Shabbat/Yom Tov (special theme)**:
- Background: Deep navy `#0A1628`
- Primary text: Warm white `#F5F0E8`
- Accent: Soft gold `#D4AF37`
- Secondary: Muted blue-silver `#8B9DC3`

**Fast Day theme**:
- Background: Muted grey-white `#EDEBE8`
- Accent: Subdued dark red `#5C2626`

Theme transition: 30-minute crossfade starting at candle-lighting (Friday) or at the halachic start of the period.

### 4.4 Screen Layout (Landscape — Primary Target)

```
┌─────────────────────────────────────────────────────────────┐
│  ┌──────────────────────────────────────────────────────┐   │
│  │              HEADER BAR (≈8% height)                 │   │
│  │  [Hebrew Date]          [Location]      [Civil Date] │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌──────────────────────┐  ┌────────────────────────────┐   │
│  │                      │  │                            │   │
│  │   LEFT PANEL (55%)   │  │   RIGHT PANEL (45%)        │   │
│  │                      │  │                            │   │
│  │   ┌──────────────┐   │  │   ┌────────────────────┐   │   │
│  │   │ PARSHA NAME  │   │  │   │   ZMANIM TABLE     │   │   │
│  │   │ (very large) │   │  │   │                    │   │   │
│  │   └──────────────┘   │  │   │  Alot ........4:59 │   │   │
│  │                      │  │   │  Netz ........6:18 │   │   │
│  │   ┌──────────────┐   │  │   │  Sof Shema...9:28 │   │   │
│  │   │ TEFILLAH     │   │  │   │  Sof Tefillah10:32│   │   │
│  │   │ NOTES        │   │  │   │  Chatzot ....12:42│   │   │
│  │   │              │   │  │   │  Mincha G...1:15  │   │   │
│  │   │ • No Tachanun│   │  │   │  Plag .......5:50 │   │   │
│  │   │ • Ya'aleh    │   │  │   │  Shkiah .....7:06 │   │   │
│  │   │   V'Yavo     │   │  │   │  Tzeit ......7:32 │   │   │
│  │   │ • Hallel     │   │  │   │                    │   │   │
│  │   │   (half)     │   │  │   │  ┌──────────────┐  │   │   │
│  │   └──────────────┘   │  │   │  │ CANDLE LIGHT │  │   │   │
│  │                      │  │   │  │   6:36 PM     │  │   │   │
│  │   ┌──────────────┐   │  │   │  └──────────────┘  │   │   │
│  │   │ PERIOD INFO  │   │  │   └────────────────────┘   │   │
│  │   │ Omer Day 8   │   │  │                            │   │
│  │   │ Chol HaMoed  │   │  │   ┌────────────────────┐   │   │
│  │   │ Day 3        │   │  │   │ NEXT ZMAN COUNTDOWN│   │   │
│  │   └──────────────┘   │  │   │ Mincha Gedolah     │   │   │
│  │                      │  │   │ in 1h 23m          │   │   │
│  └──────────────────────┘  │   └────────────────────┘   │   │
│                            └────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              FOOTER BAR (≈5% height)                 │   │
│  │  [Current Time ‫שעון‬]    [Special Shabbat name]      │   │
│  │                         [Shabbat ends: 7:49]         │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 4.5 Screen Layout (Portrait — Tablet / Vertical Monitor)

In portrait mode, the layout stacks vertically:

```
┌───────────────────────────┐
│       HEADER BAR          │
│  Hebrew Date / Civil Date │
├───────────────────────────┤
│                           │
│      PARSHA NAME          │
│      (very large)         │
│                           │
├───────────────────────────┤
│      TEFILLAH NOTES       │
│  No Tachanun · Half Hallel│
│  Ya'aleh V'Yavo           │
├───────────────────────────┤
│                           │
│      ZMANIM TABLE         │
│      (two columns)        │
│                           │
├───────────────────────────┤
│  PERIOD / OMER / CANDLES  │
├───────────────────────────┤
│  NEXT ZMAN     │  CLOCK   │
├───────────────────────────┤
│       FOOTER              │
└───────────────────────────┘
```

### 4.6 Responsive Breakpoints

| Breakpoint | Target | Layout |
|---|---|---|
| ≥1280px wide | Large TV / projector | Landscape 2-column |
| 768–1279px wide | Small monitor / large tablet landscape | Landscape 2-column (compressed) |
| <768px wide OR portrait aspect | Tablet portrait / phone | Single column stacked |

All sizing is done in `vw`/`vh`/`vmin` units and CSS `clamp()` for fluid typography. No pixel breakpoints for font sizes — everything scales with viewport.

### 4.7 Visual Elements & Icons

| Element | Representation |
|---|---|
| **Parsha name** | Large Hebrew text, with subtle decorative Torah-scroll SVG finials (atzei chaim) flanking it |
| **Candle lighting** | Small SVG candle icon (two flames for Shabbat, appropriate count for Chanukah) — animated with a gentle flicker (see §4.8) |
| **Havdalah / Shabbat end** | Three-star icon (כוכבים) |
| **Sunrise** | Small sun-rising SVG |
| **Sunset** | Small sun-setting SVG |
| **Fast day** | Muted plate-with-X icon |
| **Omer count** | Wheat sheaf icon with day number |
| **Hallel** | Musical note or shofar icon |
| **Rosh Chodesh** | Crescent moon icon |
| **Current/next zman** | Highlighted row with subtle pulsing dot (see §4.8) |
| **Tachanun status** | ✓ (said) / ✗ (omitted), colored accordingly |

Icons are all inline SVG, monochrome, using the accent color. No raster images. They should feel like they belong in a typeset siddur margin.

### 4.8 Ambient Animations

These animations must be **barely perceptible** — the kind of thing you notice only if you stare, giving the screen a "living" quality without drawing the eye during davening.

1. **Candle flicker**: The candle-flame SVG has a very slow, randomized CSS animation on its `opacity` (0.85–1.0) and a tiny `translateY` jitter (±0.5px). Period: 3–5 seconds, eased. Only active when candle lighting is displayed (Erev Shabbat/YT).

2. **Next-zman pulse**: The dot/indicator next to the upcoming zman has a slow breathing animation — `opacity` from 0.4 to 1.0, period 4 seconds, `ease-in-out`. When that zman arrives, the row briefly glows (0.5s highlight) and the indicator moves to the next zman.

3. **Time separator blink**: The colon in the current-time display blinks at 1-second intervals (standard clock behavior) — but fades rather than snaps: `opacity` 0→1→0 sinusoidally over 2 seconds.

4. **Theme transitions**: When switching between weekday and Shabbat themes (at candle-lighting time), all colors crossfade over 30 seconds using CSS `transition` on custom properties.

5. **Subtle background texture drift**: An extremely faint SVG noise/parchment texture on the background has a very slow CSS `background-position` animation (one full cycle per 120 seconds). Almost invisible — just prevents the screen from looking "dead."

6. **Seasonal decorative accent** (optional): A tiny SVG element in a corner that changes seasonally — a subtle lulav during Sukkot, a menorah during Chanukah, matzot during Pesach — appearing and fading gently. No larger than 3% of screen area.

### 4.9 Accessibility & Readability

- All text meets WCAG AAA contrast ratio (7:1) against its background.
- No information conveyed by color alone — icons and text labels accompany every color-coded element.
- Right-to-left layout as primary (Hebrew), with proper `dir="rtl"` on the root element.
- If bilingual mode is enabled, Hebrew takes visual priority (larger, primary position), English is subordinate.

---

## 5. Application Architecture

### 5.1 Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | React 18+ with TypeScript | Component model, hooks for timers, ecosystem |
| **Build** | Vite | Fast dev server, optimized production build |
| **Styling** | Tailwind CSS + CSS custom properties | Utility-first with theming via custom properties for dynamic color changes |
| **Calendar engine** | `@hebcal/core` | Client-side, offline-capable, well-maintained |
| **Zmanim** | `@hebcal/core` Zmanim + Chabad.org RSS (proxy) | Dual-source reliability |
| **State management** | React Context + `useReducer` | Lightweight, no external deps needed |
| **Testing** | Vitest + React Testing Library + Playwright | Unit, component, and E2E |
| **Deployment** | Static files (Netlify / Vercel / any CDN, or local Raspberry Pi) | No server required |

### 5.2 Module Structure

```
src/
├── core/
│   ├── hebrewCalendar.ts        # Wrapper around @hebcal/core
│   ├── zmanimService.ts         # Dual-source zmanim fetching & merging
│   ├── tefillahEngine.ts        # Tachanun, Ya'aleh V'Yavo, Hallel, etc.
│   ├── periodDetector.ts        # Omer, Chol HaMoed, Three Weeks, etc.
│   ├── parshaService.ts         # Weekly parsha resolution
│   ├── specialShabbatDetector.ts # Zachor, Shekalim, Parah, HaChodesh, etc.
│   └── themeEngine.ts           # Dynamic theme selection based on day type
│
├── components/
│   ├── layout/
│   │   ├── InfoScreen.tsx       # Root layout (landscape/portrait switch)
│   │   ├── Header.tsx           # Date bar
│   │   └── Footer.tsx           # Clock, special Shabbat, Shabbat end
│   ├── panels/
│   │   ├── ParshaPanel.tsx      # Large parsha display
│   │   ├── ZmanimPanel.tsx      # Zmanim table with highlight
│   │   ├── TefillahNotes.tsx    # Tachanun, inserts, Hallel
│   │   ├── PeriodInfo.tsx       # Omer, Chol HaMoed, special period
│   │   └── NextZman.tsx         # Countdown to next halachic time
│   ├── decorative/
│   │   ├── CandleIcon.tsx       # Animated candle SVG
│   │   ├── SeasonalAccent.tsx   # Corner seasonal decoration
│   │   └── TorahFinials.tsx     # Decorative atzei chaim SVG
│   └── common/
│       ├── HebrewDate.tsx
│       ├── Clock.tsx            # Animated current time
│       └── ZmanRow.tsx          # Single zman line with icon
│
├── hooks/
│   ├── useCurrentTime.ts        # 1-second tick
│   ├── useZmanim.ts             # Fetch + compute zmanim
│   ├── useTheme.ts              # Theme switching logic
│   ├── useNextZman.ts           # Countdown computation
│   └── useOrientation.ts       # Landscape/portrait detection
│
├── data/
│   ├── tachanunRules.ts         # Complete tachanun rule set
│   ├── omerSefirot.ts           # 49 sefirah names (Hebrew)
│   ├── parshaNames.ts           # All parsha names in Hebrew
│   └── tefillahInserts.ts      # Names of all inserts
│
├── config/
│   └── defaultConfig.ts
│
├── types/
│   └── index.ts                 # TypeScript interfaces
│
└── App.tsx
```

### 5.3 Data Flow

```
[1-second timer tick]
        │
        ▼
[useCurrentTime hook] ──► current Date object
        │
        ├──► [hebrewCalendar] ──► Hebrew date, parsha, holidays
        │
        ├──► [zmanimService] ──► Today's zmanim (cached, refreshed at midnight)
        │
        ├──► [tefillahEngine] ──► Tachanun, inserts, Hallel status
        │         (takes: hebrewDate, dayOfWeek, holidays, tefillah time)
        │
        ├──► [periodDetector] ──► Active special periods, Omer day
        │
        ├──► [useNextZman] ──► Which zman is next, countdown
        │
        └──► [themeEngine] ──► Current theme (weekday/shabbat/fast/YT)
                 │
                 ▼
        [React component tree re-renders]
```

### 5.4 Refresh Strategy

| Data | Refresh Interval | Trigger |
|---|---|---|
| Current time | 1 second | `setInterval` |
| Hebrew date & parsha | At midnight + at sunset | Date change or halachic day change |
| Zmanim (computed) | Once at load, re-compute at midnight | Also on location change |
| Zmanim (RSS) | Once per hour, with 24h cache | `fetch` with fallback |
| Tefillah notes | Derived from Hebrew date | Recomputed when date changes |
| Theme | Continuously (checks against candle-lighting time) | Derived from current time vs. zmanim |

### 5.5 Offline Resilience

The app must work when the network is unavailable:

- `@hebcal/core` runs entirely client-side — all calendar, parsha, and basic zmanim computation works offline.
- Chabad.org RSS zmanim are cached in `localStorage` with a TTL of 48 hours. If a fresh fetch fails, cached data is used and a subtle indicator (small dot in the footer) signals stale data.
- A Service Worker (Workbox) caches all static assets for true offline operation.
- **The app never shows a blank screen or an error page.** If RSS is down, it silently uses `@hebcal/core` zmanim.

### 5.6 CORS Considerations

The Chabad.org RSS feed likely does not serve CORS headers for browser-based fetches. Solutions:

1. **Preferred**: A tiny proxy endpoint. If deploying on Vercel/Netlify, use an edge function / serverless function:
   ```
   /api/zmanim-proxy?locationId=704 → fetches RSS, returns JSON
   ```
2. **Alternative**: Pre-fetch zmanim server-side at build/deploy time for the current week (works for a Raspberry Pi deployment).
3. **Fallback**: Rely entirely on `@hebcal/core` client-side zmanim.

---

## 6. Halachic Day Boundary Handling

A critical subtlety: the Jewish day begins at sunset. The infoscreen must handle this correctly:

- **Before sunset**: Display today's (civil) zmanim and tefillah info.
- **After sunset (shkiah) but before midnight**: The halachic day has changed. The Hebrew date, tefillah notes, and period info should reflect the **new** halachic day. However, zmanim still show today's values (tomorrow's zmanim will be displayed after civil midnight, or optionally, "tomorrow's" zmanim can be shown in a secondary section).
- **Special case — Friday night**: After candle-lighting time, switch to Shabbat theme and display Shabbat information (parsha for tomorrow's reading, Shabbat zmanim including end time).
- **Special case — Motzaei Shabbat**: After Shabbat ends (tzeit), switch back to weekday theme and advance the Hebrew date.

Implementation: Maintain two date contexts — `civilDate` and `halachicDate`. The `halachicDate` advances at sunset.

---

## 7. Special Cases & Edge Cases

A proper gabbai thinks about the edge cases. Here is a non-exhaustive list that the implementation must handle:

1. **Double parshiyot** (e.g., Vayakhel-Pekudei): Display as combined name.
2. **No parsha week** (Yom Tov falls on Shabbat): Show the Yom Tov reading instead.
3. **Shabbat Chol HaMoed**: Show Chol HaMoed reading + parsha context.
4. **Leap year vs. regular year**: Adar I / Adar II parsha split, Purim Katan.
5. **Fast day postponed to Sunday**: 17 Tammuz, 9 Av, Tzom Gedaliah when falling on Shabbat.
6. **Erev Pesach on Shabbat**: Unique halachic situation (Ta'anit Bechorot moved, Shabbat HaGadol moved).
7. **Two-day Rosh Chodesh vs. one-day**: Display both dates or single date accordingly.
8. **Chanukah + Shabbat + Rosh Chodesh**: Triple-header — all relevant info displayed.
9. **Isru Chag**: Detect the day after each Yom Tov.
10. **Year transition**: Handle Hebrew year rollover at Rosh Hashanah correctly.
11. **Daylight Saving Time transitions**: Zmanim must use the correct UTC offset. `@hebcal/core` handles this via `Intl.DateTimeFormat`, but verify the configured timezone is correct.
12. **Very early / very late Shabbat times**: In summer (Israel), Shabbat can start as late as 7:30+ PM. In winter, as early as 4:00 PM. The countdown and theme switching must handle both gracefully.

---

## 8. Admin / Configuration Interface

An optional lightweight admin page (`/admin`) accessible by the gabbai:

- Set location (search by city name, select from Chabad.org location list, or enter lat/long manually).
- Choose zmanim source (Chabad / Hebcal / both).
- Set candle-lighting offset (18/22/30/40 minutes).
- Set havdalah method (standard 42 min / Rabbeinu Tam 72 min).
- Toggle bilingual mode.
- Set nusach (Chabad / Ashkenaz / Sefard / Edot HaMizrach) — affects Tachanun rules and tefillah notes.
- Enter fixed minyan times (optional overlay on the zmanim table).
- Toggle: show Daf Yomi.
- Toggle: show secular date.
- Emergency banner (free text, displayed at top — e.g., "Minyan at 5:00 today", "Kiddush sponsored by…").
- Password-protected (simple PIN stored in localStorage).

---

## 9. Deployment Models

| Model | Description | Best For |
|---|---|---|
| **Cloud CDN** | Static build on Vercel/Netlify with serverless proxy for RSS | Any shul with internet |
| **Raspberry Pi kiosk** | Chromium in kiosk mode, local build | Offline-first, dedicated screen |
| **Tablet PWA** | Install as PWA on iPad/Android tablet | Portable, meeting rooms |

In all cases, the app is a **static SPA** with an optional serverless proxy function. No database. No user accounts (except optional admin PIN).

---

## 10. Localization & Nusach Support

### 10.1 Language Modes

| Mode | Hebrew Date | Zmanim Labels | Tefillah Notes | Parsha Name |
|---|---|---|---|---|
| `he` | כ״ג ניסן תשפ״ו | עלות השחר | אין תחנון | שמיני |
| `en` | 23 Nissan 5786 | Dawn (Alot HaShachar) | No Tachanun | Shemini |
| `he-en` | Both stacked | Hebrew primary, English small | Both | Both |

### 10.2 Nusach Variations

The Tachanun rules, Hallel customs, and certain tefillah notes vary by nusach. The `config.nusach` parameter selects the appropriate rule set. Initial implementation covers:

- **Chabad (Nusach Ari)**: Most detailed — includes Chabad-specific no-Tachanun days (e.g., Kislev 19–20, Yud-Tes Kislev; 12–13 Tammuz; etc.).
- **Ashkenaz**: Standard Ashkenazi rules.
- **Sefard (non-Chabad)**: Minor variations from Ashkenaz.
- **Edot HaMizrach**: Different Tachanun text/posture, different Selichot period, etc.

---

## 11. Performance Targets

| Metric | Target |
|---|---|
| First Contentful Paint | < 1.5 seconds |
| Time to Interactive | < 2.5 seconds |
| JS bundle (gzipped) | < 150 KB |
| Memory usage (steady state) | < 50 MB |
| CPU usage (steady state) | < 2% (no continuous JS computation) |
| 24/7 runtime without refresh | Indefinite (auto-refresh at midnight as a safety net) |

The app must run on a Raspberry Pi 3B+ in Chromium kiosk mode without stuttering.

---

## 12. Chabad-Specific Additions (for `nusach: "chabad"`)

Since the primary deployment target is Kfar Chabad, these Chabad-specific observances are included:

- **Yud-Tes Kislev** (19 Kislev): No Tachanun, special mention as "Rosh Hashanah of Chassidut."
- **Yud Shvat** (10 Shvat): Yahrzeit of Previous Rebbe; Hilula observance note.
- **Gimmel Tammuz** (3 Tammuz): Yahrzeit of the Rebbe.
- **Yud-Beis/Yud-Gimmel Tammuz** (12–13 Tammuz): Chag HaGeulah of Previous Rebbe. No Tachanun.
- **Chof-Av** (20 Av): Yahrzeit of Rabbi Levi Yitzchak Schneerson.
- **Chai Elul** (18 Elul): Birthday of Baal Shem Tov and Alter Rebbe.
- **Hei Tevet** (5 Tevet): "Didan Notzach" — victory of the sefarim.
- **Beis Nissan** (2 Nissan): Birthday of the Rebbe.
- **Yud-Aleph Nissan** (11 Nissan): Birthday of the Rebbe.

These dates trigger a subtle special indicator and suppress Tachanun where applicable.

---

## 13. Summary of Zmanim Displayed

### 13.1 Always Displayed

| Zman | Hebrew | Icon |
|---|---|---|
| Alot HaShachar | עלות השחר | — |
| Misheyakir (Earliest Tallit/Tefillin) | משיכיר | — |
| HaNetz HaChamah (Sunrise) | הנץ החמה | ☀ rising |
| Sof Zman Shema | סוף זמן ק״ש | — |
| Sof Zman Tefillah | סוף זמן תפילה | — |
| Chatzot HaYom (Midday) | חצות היום | — |
| Mincha Gedolah | מנחה גדולה | — |
| Mincha Ketanah | מנחה קטנה | — |
| Plag HaMincha | פלג המנחה | — |
| Shkiah (Sunset) | שקיעה | ☀ setting |
| Tzeit HaKochavim (Nightfall) | צאת הכוכבים | ✦ |
| Chatzot HaLailah (Midnight) | חצות הלילה | — |

### 13.2 Conditionally Displayed

| Zman | Condition |
|---|---|
| Candle Lighting | Friday / Erev Yom Tov |
| Shabbat/YT End | Shabbat / Yom Tov |
| Fast Begins | Fast day (if not from previous evening) |
| Fast Ends | Fast day |
| Earliest Chametz Eating | Erev Pesach |
| Latest Chametz Burning | Erev Pesach |

---

## 14. Data Attribution

The footer or admin page must include attribution per license requirements:

- "Powered by Hebcal.com" (CC BY 4.0 requirement)
- "Zmanim via Chabad.org" (if using their RSS feed)
- Open-source license notices bundled in the build.
