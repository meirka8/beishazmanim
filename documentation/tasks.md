# Shul Infoscreen — Tasks & Implementation Plan

_Each task includes acceptance criteria and required tests._

---

## Phase 0: Project Setup

### T0.1 — Initialize Project Scaffold

**Description**: Create Vite + React + TypeScript project with Tailwind CSS, configure ESLint, Prettier, and Vitest.

**Steps**:
1. `npm create vite@latest shul-infoscreen -- --template react-ts`
2. Install dependencies: `@hebcal/core`, `tailwindcss`, `vitest`, `@testing-library/react`, `playwright`, `@testing-library/jest-dom`.
3. Configure Tailwind with custom color palette (weekday, Shabbat, fast-day themes) as CSS custom properties.
4. Configure Vitest with jsdom environment.
5. Set up Playwright config for E2E tests.
6. Create folder structure per design.md §5.2.
7. Add `config/defaultConfig.ts` with Kfar Chabad defaults.

**Acceptance**: `npm run dev` starts cleanly; `npm run test` runs with zero tests passing (placeholder); `npm run build` produces a static bundle.

**Tests**:
- `T0.1.test`: Vitest config resolves correctly (smoke test: `expect(true).toBe(true)`).

---

### T0.2 — Define TypeScript Interfaces

**Description**: Create all shared types in `src/types/index.ts`.

**Types to define**:
```typescript
interface AppConfig { location, zmanimSource, candleLightingMinutes, havdalahMinutes, locale, nusach, customMinyanTimes, theme }
interface ZmanEntry { name: string; nameHe: string; time: Date; icon?: string; category: 'morning' | 'afternoon' | 'evening' | 'night' }
interface ZmanimDay { date: Date; hebrewDate: string; zmanim: ZmanEntry[]; candleLighting?: Date; shabbatEnd?: Date; fastStart?: Date; fastEnd?: Date }
interface TefillahStatus { tachanun: { shacharit: boolean; mincha: boolean; reason?: string }; yapiInsert: 'yaaleh_vyavo' | 'al_hanissim' | null; hallel: 'full' | 'half' | null; mashivHaruach: boolean; vtenTalUmatar: boolean; aneinu: boolean; birkatKohanim: boolean }
interface PeriodInfo { omer?: { day: number; weeksAndDays: string; sefirah: string; sefirahHe: string }; cholHamoed?: { festival: 'pesach' | 'sukkot'; dayNumber: number }; specialPeriod?: string; chanukahCandle?: number }
interface ParshaInfo { name: string; nameHe: string; isDouble: boolean; specialShabbat?: string; specialShabbatHe?: string }
type ThemeMode = 'weekday' | 'shabbat' | 'yomtov' | 'fast'
```

**Tests**:
- `T0.2.test`: TypeScript compilation succeeds with sample data conforming to each interface.

---

## Phase 1: Core Halachic Logic Engine

### T1.1 — Hebrew Calendar Wrapper

**Description**: Build `src/core/hebrewCalendar.ts` wrapping `@hebcal/core` to provide:
- `getHebrewDate(date: Date): { day, month, monthHe, year, dayOfWeek, isLeapYear }`
- `getHolidays(date: Date): HolidayInfo[]`
- `getRoshChodesh(date: Date): boolean`
- `isShabbat(date: Date): boolean`
- `getHalachicDate(civilDate: Date, sunset: Date): HebrewDate` — returns the correct halachic date, advancing after sunset.

**Tests** (`hebrewCalendar.test.ts`):
- Returns correct Hebrew date for 2024-09-15 (should be around 12 Elul 5784).
- Returns Rosh Hashanah holidays for 1 Tishrei.
- Correctly advances halachic date after sunset (pass a time 1 minute after sunset → should return next Hebrew day).
- Handles leap year detection.
- Returns correct month name for Adar I vs Adar II in leap year.
- Correctly identifies Rosh Chodesh for 1-day and 2-day cases.
- Identifies Shabbat correctly for various dates.

---

### T1.2 — Parsha Service

**Description**: Build `src/core/parshaService.ts`:
- `getParsha(date: Date): ParshaInfo` — returns the upcoming Shabbat's parsha, or current parsha if it's Shabbat.
- Handle double parshiyot.
- Handle weeks when Yom Tov replaces the regular reading.
- Detect special Shabbatot (Zachor, Shekalim, Parah, HaChodesh, Shuva, HaGadol, Chazon, Nachamu, Shira, Bereishit).

**Tests** (`parshaService.test.ts`):
- Returns "Vayakhel-Pekudei" as a double parsha in the correct year.
- Returns Yom Tov reading name when Shabbat coincides with Yom Tov.
- Returns "Shabbat Zachor" for the Shabbat before Purim.
- Returns "Shabbat HaGadol" for the Shabbat before Pesach.
- Returns "Shabbat Shuva" for the Shabbat between Rosh Hashanah and Yom Kippur.
- Returns "Shabbat Chazon" for the Shabbat before 9 Av.
- Returns "Shabbat Nachamu" for the Shabbat after 9 Av.
- Returns correct parsha for the Shabbat after Simchat Torah (Bereishit).
- Returns correct parsha on Friday (upcoming Shabbat) vs. on Shabbat itself.
- Returns correct special reading for Shabbat Chol HaMoed Pesach.
- Returns correct special reading for Shabbat Chol HaMoed Sukkot.

---

### T1.3 — Tachanun Engine

**Description**: Build `src/core/tefillahEngine.ts`, starting with the `shouldSayTachanun` function. Implement the complete rule set from design.md §3.1.

**Implementation notes**:
- Accept `nusach` parameter to select rule variant.
- For Chabad nusach: include Yud-Tes Kislev, Yud-Beis/Yud-Gimmel Tammuz, and other Chabad-specific no-Tachanun days.
- Return `{ say: boolean, reason: string }` where reason explains _why_ (e.g., "Rosh Chodesh", "Month of Nissan", "Erev Shabbat Mincha").

**Tests** (`tachanun.test.ts`):
- No Tachanun on Rosh Chodesh (Shacharit and Mincha).
- No Tachanun on 15 Shvat (Tu BiShvat).
- No Tachanun during entire month of Nissan.
- No Tachanun on Lag BaOmer.
- No Tachanun on Chanukah (all 8 days).
- No Tachanun on Purim (14 Adar).
- No Tachanun on Shushan Purim (15 Adar).
- No Tachanun on Purim Katan (14 Adar I in leap year).
- No Tachanun on Isru Chag (day after Pesach, Shavuot, Sukkot).
- No Tachanun on Erev Rosh Hashanah.
- No Tachanun on Erev Yom Kippur.
- No Tachanun 9–13 Tishrei (Chabad nusach).
- No Tachanun at Friday Mincha.
- No Tachanun at Erev Rosh Chodesh Mincha.
- Tachanun IS said on a regular weekday (e.g., 15 Cheshvan, Tuesday).
- Chabad: No Tachanun on 19 Kislev.
- Chabad: No Tachanun on 12–13 Tammuz.
- Returns correct reason string for each case.
- Handles Chol HaMoed (no Tachanun).
- Handles Shabbat (no Tachanun — though Tachanun is not relevant, the function should still return false).

---

### T1.4 — Tefillah Inserts (Ya'aleh V'Yavo, Al HaNissim, etc.)

**Description**: Extend `tefillahEngine.ts` with:
- `getInserts(hebrewDate): TefillahInserts`
- Covers: Ya'aleh V'Yavo, Al HaNissim, Mashiv HaRuach / Morid HaTal, V'Ten Tal U'Matar / V'Ten Bracha, Aneinu (fast days), Hallel (full/half/none).

**Tests** (`tefillahInserts.test.ts`):
- Ya'aleh V'Yavo on Rosh Chodesh.
- Ya'aleh V'Yavo on Chol HaMoed Pesach.
- Ya'aleh V'Yavo on Chol HaMoed Sukkot.
- Al HaNissim on 25 Kislev (first day Chanukah).
- Al HaNissim on last day Chanukah.
- Al HaNissim on 14 Adar (Purim).
- No Al HaNissim on 13 Adar (Ta'anit Esther).
- Full Hallel on Sukkot day 1.
- Half Hallel on Pesach day 7 (EY).
- Full Hallel on all 8 days of Chanukah.
- Half Hallel on Rosh Chodesh.
- No Hallel on regular weekday.
- Mashiv HaRuach active on 22 Tishrei (after Shmini Atzeret Musaf).
- Morid HaTal active on 16 Nissan (after Pesach day 1 Musaf).
- V'Ten Tal U'Matar active on 8 Cheshvan (Eretz Yisrael).
- V'Ten Bracha active on 16 Nissan.
- Aneinu on 17 Tammuz.
- Aneinu on Tzom Gedaliah.
- No Aneinu on a regular weekday.
- Shavuot: Full Hallel, no Ya'aleh V'Yavo (full YT amidah).

---

### T1.5 — Period Detector

**Description**: Build `src/core/periodDetector.ts`:
- `getActivePeriods(hebrewDate): PeriodInfo`
- Detects: Omer count (+ sefirah name), Chol HaMoed (festival + day number), Three Weeks, Nine Days, Selichot period, Aseret Yemei Teshuvah, Chanukah (+ candle number), Shovavim.

**Tests** (`periodDetector.test.ts`):
- Omer day 1 on 16 Nissan (night).
- Omer day 33 on 18 Iyar (Lag BaOmer).
- Omer day 49 on 5 Sivan.
- No Omer on 6 Sivan (Shavuot).
- No Omer on 15 Nissan (first day Pesach).
- Omer sefirah: day 1 = "Chesed she'b'Chesed", day 49 = "Malchut she'b'Malchut".
- Weeks-and-days: day 8 = "שבוע אחד ויום אחד".
- Weeks-and-days: day 23 = "שלושה שבועות ושני ימים".
- Chol HaMoed Pesach day 1 on 16 Nissan (EY).
- Chol HaMoed Sukkot day 1 on 16 Tishrei.
- Chol HaMoed day number increments correctly.
- Three Weeks active on 17 Tammuz.
- Three Weeks active on 8 Av.
- Three Weeks NOT active on 16 Tammuz.
- Nine Days active on 1 Av through 9 Av.
- Aseret Yemei Teshuvah active on 3 Tishrei.
- Chanukah candle count: 25 Kislev = 1, 26 Kislev = 2, etc.
- Selichot period detection for Ashkenazi (at least 4 days before RH).
- Shovavim period: active during parshiyot Shemot through Mishpatim.

---

### T1.6 — Special Shabbat & Special Day Detector

**Description**: Build `src/core/specialShabbatDetector.ts`:
- Detect the four special parshiyot (Shekalim, Zachor, Parah, HaChodesh) and all named Shabbatot.
- Detect special days within the week that affect the display: e.g., upcoming fast day, upcoming Yom Tov.

**Tests** (`specialShabbat.test.ts`):
- Shabbat Shekalim identified on correct date (Shabbat before/on 1 Adar).
- Shabbat Zachor identified (Shabbat before Purim).
- Shabbat Parah identified (2 Shabbatot before HaChodesh).
- Shabbat HaChodesh identified (Shabbat before/on 1 Nissan).
- Shabbat Shuva between RH and YK.
- Shabbat HaGadol before Pesach.
- Shabbat Chazon before 9 Av.
- Shabbat Nachamu after 9 Av.
- Shabbat Shira during parshat Beshalach.
- Shabbat Bereishit after Simchat Torah.
- Shabbat Mevarchim detected on last Shabbat of month (NOT before Tishrei).
- Multiple overlaps: Shabbat Rosh Chodesh + Shekalim.

---

## Phase 2: Zmanim Data Layer

### T2.1 — Local Zmanim Computation

**Description**: Build `src/core/zmanimService.ts` using `@hebcal/core`'s Zmanim class:
- `computeZmanim(date: Date, config: LocationConfig): ZmanimDay`
- Compute all 12+ zmanim from design.md §13.
- Compute conditional zmanim (candle lighting, Shabbat end, fast start/end).

**Tests** (`zmanimLocal.test.ts`):
- All 12 standard zmanim are returned and are Date objects.
- Zmanim are in chronological order (alot < misheyakir < sunrise < ... < midnight).
- Candle lighting is returned on Friday (and is sunset minus configured offset).
- Candle lighting is NOT returned on Tuesday.
- Shabbat end is returned on Shabbat (sunset + configured havdalah minutes).
- Fast start/end returned on 17 Tammuz.
- Zmanim change between summer and winter dates (sunrise earlier in summer).
- Sha'ah Zmanit is approximately correct (sunrise-to-sunset / 12).
- Erev Pesach: chametz eating deadline and burning deadline computed.
- Handles DST transition date correctly (times don't jump erratically).

---

### T2.2 — Chabad.org RSS Fetcher & Parser

**Description**: Build RSS fetch + parse module:
- `fetchChabadZmanim(locationId: number, date?: Date): Promise<ZmanimDay>`
- Parse XML RSS response into `ZmanimDay` structure.
- Cache results in localStorage with date key.
- Graceful fallback: if fetch fails, return null (caller will use local computation).

**Tests** (`chabadRss.test.ts`):
- Parses a mocked RSS XML string correctly (use the actual XML from our fetch as fixture).
- Extracts all 14 zmanim items from the fixture.
- Correctly parses time strings ("6:18 AM" → Date object with correct hours/minutes).
- Correctly extracts Hebrew date from `<hebrew_date>` element.
- Handles missing `<category>` gracefully.
- Returns null on network error (mocked fetch failure).
- Returns null on malformed XML.
- Caching: stores result, returns cached on second call without re-fetching.
- Cache expiry: returns null for stale cache (>48h).

---

### T2.3 — Zmanim Merger

**Description**: Merge logic that combines local and RSS zmanim:
- `getZmanim(date, config): ZmanimDay` — orchestrates both sources per `config.zmanimSource`.
- If "chabad": prefer RSS, fallback to local.
- If "hebcal": use local only.
- If "both": show both side-by-side (indicate source).

**Tests** (`zmanimMerger.test.ts`):
- "chabad" mode: returns RSS data when available.
- "chabad" mode: falls back to local when RSS returns null.
- "hebcal" mode: never calls RSS fetcher.
- "both" mode: returns both with source labels.
- Merge doesn't crash when RSS has fewer zmanim than expected.

---

## Phase 3: Theme Engine

### T3.1 — Theme Engine & Dynamic CSS Properties

**Description**: Build `src/core/themeEngine.ts`:
- `getCurrentTheme(hebrewDate, currentTime, zmanim, config): ThemeMode`
- Determine: weekday, shabbat, yomtov, or fast.
- Apply theme by setting CSS custom properties on `:root`.
- Handle transitions: 30-second crossfade at candle-lighting.

**Tests** (`themeEngine.test.ts`):
- Returns 'weekday' on a regular Tuesday at noon.
- Returns 'shabbat' on Friday after candle-lighting time.
- Returns 'shabbat' on Saturday morning.
- Returns 'weekday' on Saturday night after Shabbat end.
- Returns 'fast' on 17 Tammuz.
- Returns 'yomtov' on 15 Nissan.
- Returns 'shabbat' (not 'yomtov') when Yom Tov falls on Shabbat (Shabbat takes visual priority).
- Transition timing: detects the 30-minute window before candle-lighting for crossfade trigger.

---

## Phase 4: UI Components

### T4.1 — Layout Shell (InfoScreen)

**Description**: Build `src/components/layout/InfoScreen.tsx`:
- Detects viewport orientation (landscape vs. portrait) using `useOrientation` hook.
- Renders two-column layout in landscape, single-column in portrait.
- Applies current theme's CSS custom properties.
- Full viewport height/width, no scroll.

**Tests** (`InfoScreen.test.tsx`):
- Renders without crashing.
- In landscape (mocked `window.innerWidth > window.innerHeight`): contains two panel areas.
- In portrait: contains single stacked layout.
- Applies `data-theme` attribute matching current theme.

---

### T4.2 — Header Component

**Description**: Build `src/components/layout/Header.tsx`:
- Displays Hebrew date (large), civil date (small), and location name.
- Bilingual mode: Hebrew primary, English below.

**Tests** (`Header.test.tsx`):
- Renders Hebrew date text.
- Renders location name from config.
- In `he` locale: no English date shown.
- In `he-en` locale: both Hebrew and English dates visible.

---

### T4.3 — Footer Component

**Description**: Build `src/components/layout/Footer.tsx`:
- Live clock (animated colon blink).
- Special Shabbat name (if applicable).
- Shabbat/YT end time (if applicable).
- Attribution line (small).

**Tests** (`Footer.test.tsx`):
- Renders current time.
- Shows Shabbat end time on Shabbat.
- Hides Shabbat end time on weekday.
- Shows special Shabbat name when present.
- Shows attribution text.

---

### T4.4 — Parsha Panel

**Description**: Build `src/components/panels/ParshaPanel.tsx`:
- Large Hebrew parsha name with decorative Torah finial SVGs.
- Double parsha displayed with hyphen.
- On Yom Tov: shows Yom Tov name instead.

**Tests** (`ParshaPanel.test.tsx`):
- Renders parsha name in Hebrew.
- Renders double parsha with correct separator (מקץ-ויגש style or hyphenated).
- Renders Yom Tov name when `parshaInfo` indicates Yom Tov.
- Renders decorative SVG elements.
- Font size is large (check CSS class or computed style).

---

### T4.5 — Zmanim Panel

**Description**: Build `src/components/panels/ZmanimPanel.tsx`:
- Tabular display of all zmanim with names and times.
- Highlight the "next upcoming" zman row.
- Icons for sunrise, sunset, tzeit.
- Conditional rows (candle lighting, fast times) appear/disappear.

**Tests** (`ZmanimPanel.test.tsx`):
- Renders all 12 standard zmanim rows.
- The "next" zman row has a highlight class/style.
- Candle lighting row appears when `candleLighting` is provided.
- Candle lighting row absent when `candleLighting` is null.
- Fast end row appears on fast day.
- Time format is correct (HH:MM in 24h or AM/PM per locale).
- Icons render as SVG elements for sunrise/sunset/tzeit.

---

### T4.6 — Tefillah Notes Panel

**Description**: Build `src/components/panels/TefillahNotes.tsx`:
- Displays list of tefillah-relevant notes for today.
- Each note has an icon and text.
- Examples: "אין אומרים תחנון", "יעלה ויבוא", "הלל (חצי)", "משיב הרוח", "ותן טל ומטר".

**Tests** (`TefillahNotes.test.tsx`):
- Shows "No Tachanun" note when tachanun is false.
- Does NOT show "No Tachanun" note on a regular weekday with tachanun.
- Shows Ya'aleh V'Yavo on Rosh Chodesh.
- Shows Al HaNissim on Chanukah.
- Shows Hallel type when applicable.
- Shows Mashiv HaRuach in winter.
- Shows Aneinu on fast day.
- Multiple notes render simultaneously (e.g., Rosh Chodesh: no tachanun + ya'aleh v'yavo + half hallel).

---

### T4.7 — Period Info Panel

**Description**: Build `src/components/panels/PeriodInfo.tsx`:
- Omer count with day number, weeks-and-days, sefirah name, and wheat-sheaf icon.
- Chol HaMoed indicator with day number.
- Chanukah candle count.
- Special period banner (Three Weeks, Nine Days, Aseret Yemei Teshuvah).

**Tests** (`PeriodInfo.test.tsx`):
- Renders Omer day and sefirah when in Omer period.
- Does not render Omer when outside the period.
- Renders Chol HaMoed with correct day number and festival name.
- Renders Chanukah candle count.
- Renders mourning banner during Three Weeks.
- Renders Aseret Yemei Teshuvah indicator (1–10 Tishrei).
- Handles compound cases: Chol HaMoed + Omer (Pesach).

---

### T4.8 — Next Zman Countdown

**Description**: Build `src/components/panels/NextZman.tsx`:
- Shows the name of the next upcoming zman and a live countdown (hours:minutes:seconds or hours:minutes).
- Updates every second.
- When the zman arrives, briefly highlights, then advances to the next.

**Tests** (`NextZman.test.tsx`):
- Renders the correct next zman name given current time and zmanim list.
- Countdown decreases (test with fake timers).
- After last zman of the day, shows first zman of next day or "—".
- Handles transition from one zman to the next.

---

### T4.9 — Clock Component

**Description**: Build `src/components/common/Clock.tsx`:
- Large current time display.
- Colon blinks (CSS animation, opacity fade).
- Hebrew numeral mode optional.

**Tests** (`Clock.test.tsx`):
- Renders current time.
- Updates when time changes (fake timers).
- Colon element has animation CSS class.

---

### T4.10 — Decorative Components (Candle, Finials, Seasonal)

**Description**: Build SVG-based decorative components:
- `CandleIcon.tsx`: Animated candle flame(s). Props: `count` (1 for YT, 2 for Shabbat).
- `TorahFinials.tsx`: Decorative atzei chaim flanking the parsha name.
- `SeasonalAccent.tsx`: Small corner SVG that changes by season/holiday.

**Tests** (`decorative.test.tsx`):
- CandleIcon renders correct number of flames.
- CandleIcon has animation CSS class on flame element.
- SeasonalAccent renders menorah during Chanukah.
- SeasonalAccent renders wheat/sheaf during Omer.
- SeasonalAccent renders lulav during Sukkot.
- SeasonalAccent renders matzah during Pesach.
- SeasonalAccent renders nothing on a regular weekday (or a generic subtle design).
- TorahFinials renders two SVG elements (left and right).

---

## Phase 5: Hooks & Integration

### T5.1 — useCurrentTime Hook

**Description**: Hook that provides a `Date` object updated every second.

**Tests** (`useCurrentTime.test.ts`):
- Returns a Date object.
- Date updates after 1 second (using fake timers).
- Cleans up interval on unmount.

---

### T5.2 — useZmanim Hook

**Description**: Hook that returns today's `ZmanimDay`, combining computation + fetching.
- Recomputes at midnight (civil date change).
- Re-fetches RSS daily.

**Tests** (`useZmanim.test.ts`):
- Returns a ZmanimDay object on initial render.
- Does not re-fetch RSS within the same hour (caching).
- Recomputes when date changes.

---

### T5.3 — useNextZman Hook

**Description**: Given current time and zmanim list, returns the next upcoming zman + time remaining.

**Tests** (`useNextZman.test.ts`):
- Returns first future zman.
- Returns correct time remaining.
- Returns null/empty after all zmanim have passed.

---

### T5.4 — useOrientation Hook

**Description**: Returns `'landscape' | 'portrait'` based on viewport dimensions. Listens to resize events.

**Tests** (`useOrientation.test.ts`):
- Returns 'landscape' when width > height.
- Returns 'portrait' when height > width.
- Updates on resize event.

---

### T5.5 — useTheme Hook

**Description**: Returns current `ThemeMode` and applies CSS custom properties to the document root.

**Tests** (`useTheme.test.ts`):
- Returns correct theme for given inputs.
- Sets CSS custom properties on document.documentElement.

---

## Phase 6: Halachic Day Boundary

### T6.1 — Sunset Day Transition

**Description**: Implement the halachic day boundary logic described in design.md §6:
- Track both civil date and halachic date.
- After sunset: advance halachic date, update tefillah notes and period info.
- Friday after candle-lighting: switch to Shabbat mode.
- Motzaei Shabbat after tzeit: switch back.

**Tests** (`dayBoundary.test.ts`):
- Before sunset on Friday: halachic date = Friday, theme = weekday.
- After candle-lighting on Friday: theme = shabbat, parsha displayed.
- Saturday morning: halachic date = Shabbat, theme = shabbat.
- After tzeit on Saturday: theme = weekday, halachic date = Sunday equivalent.
- Regular weekday after sunset: halachic date advances, tefillah notes update.
- Erev Yom Tov after candle-lighting: theme = yomtov.

---

## Phase 7: Admin Panel

### T7.1 — Admin Configuration Page

**Description**: Build `/admin` route with:
- Location settings (lat/long, timezone, Chabad location ID).
- Zmanim source toggle.
- Candle lighting minutes.
- Havdalah minutes.
- Locale toggle.
- Nusach selector.
- Custom minyan times (optional).
- Emergency banner text field.
- PIN protection (stored in localStorage).
- Save button → writes to localStorage, triggers app re-render.

**Tests** (`Admin.test.tsx`):
- Renders all form fields.
- Saving updates localStorage.
- PIN entry required before showing form.
- Invalid PIN shows error.
- Emergency banner text appears on main screen after saving.
- Changing locale updates displayed language.

---

## Phase 8: Offline & PWA

### T8.1 — Service Worker & Caching

**Description**: Add Workbox-based service worker:
- Cache all static assets (JS, CSS, fonts, SVGs).
- Cache API responses with stale-while-revalidate for RSS.
- App loads fully offline after first visit.

**Tests** (`pwa.test.ts` — Playwright E2E):
- App loads when network is offline (after initial cache).
- Zmanim display (from local computation) when RSS is unavailable.
- Stale data indicator appears in footer when RSS cache is >48h old.

---

### T8.2 — Auto-Refresh & Health

**Description**: Safety net behaviors:
- At civil midnight, the app reloads the page (or re-initializes all state) to ensure correct date transition.
- Every 6 hours, the app checks if a new version is available (compares deployed hash) and reloads if so.
- Memory usage monitoring: if `performance.memory` (Chrome only) exceeds 100MB, force reload.

**Tests** (`health.test.ts`):
- Midnight reload triggers (fake timers to 00:00).
- Version check function compares hashes correctly.

---

## Phase 9: Animations & Polish

### T9.1 — CSS Animations

**Description**: Implement all ambient animations from design.md §4.8:
1. Candle flicker (opacity + translateY).
2. Next-zman breathing pulse.
3. Clock colon fade blink.
4. Theme crossfade (30s transition on CSS custom properties).
5. Background texture drift.

**Tests** (`animations.test.ts`):
- Candle flame element has `animation` CSS property.
- Next-zman indicator has `animation` CSS property.
- Clock colon has `animation` CSS property.
- Theme transition: CSS custom properties have `transition` set.
- No animation uses `prefers-reduced-motion: reduce` when user has that setting.

---

### T9.2 — Accessibility & Reduced Motion

**Description**:
- Respect `prefers-reduced-motion` — disable all animations.
- Ensure WCAG AAA contrast on all theme variants.
- Proper `dir="rtl"` on root.
- Semantic HTML (headings, time elements, aria-labels).

**Tests** (`a11y.test.ts`):
- Root element has `dir="rtl"`.
- All text elements meet contrast ratio (use axe-core via Playwright).
- With `prefers-reduced-motion: reduce`, no elements have `animation` or `transition` properties.
- Time elements use `<time>` tags with `datetime` attribute.

---

## Phase 10: End-to-End Tests

### T10.1 — Full Day Scenarios (Playwright)

**Description**: E2E tests that mock the system clock to specific dates and verify the entire screen.

**Test cases** (`e2e/fullDay.spec.ts`):

1. **Regular Tuesday in Cheshvan**: Weekday theme, tachanun said, no special periods, 12 zmanim visible, parsha for upcoming Shabbat displayed.

2. **Friday afternoon (2h before candle-lighting)**: Weekday theme, candle-lighting time shown prominently, parsha displayed.

3. **Friday evening (after candle-lighting)**: Shabbat theme, parsha prominent, Shabbat end time in footer, no weekday-only elements.

4. **Shabbat morning**: Shabbat theme, parsha, zmanim, Shabbat end.

5. **Rosh Chodesh (weekday)**: No tachanun, Ya'aleh V'Yavo, Half Hallel, crescent moon icon.

6. **Chanukah day 3 (weekday)**: No tachanun, Al HaNissim, Full Hallel, candle count = 3, menorah seasonal accent.

7. **Chol HaMoed Pesach day 2 + Omer day 2**: No tachanun, Ya'aleh V'Yavo, Half Hallel, Chol HaMoed indicator, Omer count, matzah accent.

8. **17 Tammuz (fast day, not Shabbat)**: Fast theme, fast start/end times, Aneinu note, Three Weeks banner.

9. **Erev Yom Kippur**: No tachanun, pre-fast time shown, special solemnity.

10. **Shabbat Zachor**: Parsha + "Shabbat Zachor" label, special Maftir note.

11. **Shmini Atzeret / Simchat Torah**: Yom Tov theme, Full Hallel, special readings.

12. **Regular weekday during Omer (day 23)**: Omer count "23 days = 3 weeks + 2 days", sefirah name "Gevurah she'b'Netzach".

---

### T10.2 — Responsive Layout Tests (Playwright)

**Test cases** (`e2e/responsive.spec.ts`):

1. 1920×1080 (landscape TV): Two-column layout, large fonts.
2. 1280×720 (landscape small): Two-column, compressed.
3. 768×1024 (portrait tablet): Single-column stacked.
4. 1080×1920 (portrait TV): Single-column, large fonts.
5. 3840×2160 (4K): Scales correctly, no tiny text.

---

### T10.3 — 24-Hour Soak Test (Playwright)

**Description**: A test that fast-forwards through 24 hours of simulated time (every second = 1 minute), verifying:
- No memory leaks (heap snapshot comparison).
- No JS errors in console.
- Theme transitions occur at correct times.
- Halachic date advances at sunset.
- Midnight reload triggers.

---

## Phase 11: Documentation & Deployment

### T11.1 — README & Deployment Guide

**Description**: Write comprehensive README covering:
- Quick start (`npm install && npm run dev`).
- Configuration options.
- Deployment to Vercel / Netlify / Raspberry Pi.
- How to set up the RSS proxy.
- Customization for different nusachot.
- Attribution requirements (Hebcal CC BY 4.0, Chabad.org).

---

### T11.2 — Raspberry Pi Kiosk Setup Script

**Description**: Shell script that sets up a Raspberry Pi as a dedicated infoscreen:
- Installs Chromium.
- Configures kiosk mode (no cursor, no toolbar, fullscreen).
- Auto-start on boot.
- Daily cron to clear Chromium cache.
- Watchdog to restart Chromium if it crashes.

---

## Appendix: Test Data Fixtures

Create `test/fixtures/` containing:

- `rssFixture.xml` — Copy of the Chabad.org RSS response (the actual XML from our fetch).
- `hebrewDates.ts` — Array of `{ civil: '2025-10-03', hebrew: '1 Tishrei 5786', holidays: ['Rosh Hashanah'] }` test vectors covering all 12+ months.
- `tachanunTestCases.ts` — Array of `{ date, tefillah, expected, reason }` covering every rule.
- `omerTestCases.ts` — All 49 days with expected count, weeks-and-days, and sefirah.
- `parshaTestCases.ts` — Full year of Shabbatot with expected parsha names.
- `zmanimFixture.ts` — Sample computed zmanim for a known date/location for snapshot testing.
