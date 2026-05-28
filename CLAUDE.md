# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (Vite)
npm run build      # Type-check + production build
npm run lint       # ESLint
npm run preview    # Preview production build
npx vitest run     # Run all tests once
npx vitest run src/core/hebrewCalendar.test.ts  # Run a single test file
npx vitest         # Run tests in watch mode
```

## Architecture

**beishazmanim** is a Hebrew Jewish calendar infoscreen — a full-screen display (1920×1080) designed to be shown in a synagogue. It shows zmanim (halachic times), tefillah guidance (prayer inserts, tachanun), and special period indicators, with a theme that automatically switches between weekday/Shabbat/Yom Tov/fast-day.

### Data Flow

```
useTime (1s tick)
    → useInfoscreenData (hook, recomputes on date/18:00 boundary)
        → getZmanim (zmanimMerger)  ← tries Chabad RSS, falls back to @hebcal/core
        → getHebrewDate             ← @hebcal/core HDate; advances by 1 day if after sunset
        → getParsha                 ← weekly Torah portion
        → getActivePeriods          ← Omer, Chol HaMoed, Three Weeks, Chanukah, etc.
        → getTefillahInserts        ← Yaaleh V'yavo, Al HaNissim, Hallel, Mashiv HaRuach, etc.
        → shouldSayTachanun         ← tachanun status for shacharit & mincha
        → getCurrentTheme / applyTheme  ← sets data-theme on <html>
    → Layout → Header / PeriodBanner / ZmanimPanel (+ NextZman) / TefillahPanel / Footer
```

### Key files

| File | Purpose |
|------|---------|
| `src/config/defaultConfig.ts` | **Edit this to change location/nusach/config.** Defaults to Kfar Chabad, nusach Chabad. |
| `src/types/index.ts` | All shared interfaces: `AppConfig`, `ZmanEntry`, `TefillahStatus`, `PeriodInfo`, etc. |
| `src/core/zmanimService.ts` | Computes zmanim locally via `@hebcal/core` Zmanim class. |
| `src/core/chabadRss.ts` | Fetches Chabad.org RSS zmanim (currently returns `null` as stub — falls back to local). |
| `src/core/zmanimMerger.ts` | Orchestrates source selection: `'chabad'` → RSS (with hebcal fallback), `'hebcal'` → local only. |
| `src/core/hebrewCalendar.ts` | Wraps `@hebcal/core` HDate. `getHalachicDate()` correctly advances past sunset. |
| `src/core/tefillahEngine.ts` | Nusach-aware tachanun rules; tefillah inserts (Hallel, mashiv haruach, etc.). |
| `src/core/periodDetector.ts` | Detects special periods: Omer, Chol HaMoed, Three Weeks/Nine Days, Chanukah candle number. |
| `src/core/themeEngine.ts` | Determines `ThemeMode` from time + zmanim + calendar. Applies via `data-theme` attribute. |
| `src/hooks/useInfoscreenData.ts` | Main data hook — assembles everything above for the UI. |
| `src/index.css` | Tailwind v4 + CSS custom properties for 4 themes: `weekday` / `shabbat` / `yomtov` / `fast`. |

### Theming

Themes are CSS custom properties (`--color-background`, `--color-primary`, `--color-accent`, `--color-secondary`, `--color-highlight`) switched by `data-theme` on `<html>`. Four themes: `weekday` (default light), `shabbat` (dark blue/gold), `yomtov` (same as shabbat), `fast` (muted grey).

### `AppConfig` options

- `zmanimSource`: `'chabad'` | `'hebcal'` | `'both'` — Chabad RSS is currently stubbed to return null, always falls back to local hebcal computation.
- `nusach`: affects tachanun rules (`'chabad'` adds extra no-tachanun days like 19-20 Kislev, 12-13 Tammuz).
- `location.timezone`: `'Asia/Jerusalem'` is treated as `inIsrael = true` for Israel-specific halacha (Chol HaMoed start, hallel, vten tal umatar).
- `theme: 'auto'` uses `themeEngine`; `'dark'` forces shabbat theme; `'light'` forces weekday theme.

### Hebcal pitfalls

When matching hebcal event descriptions, use exact string matching (e.g., `d === 'Yom Kippur'`) rather than `includes()`. Hebcal generates events like "Yom Kippur Katan Kislev" (on every Erev Rosh Chodesh) and "Erev Purim" which will falsely match substring checks for "Yom Kippur" and "Purim". Similarly, `HebrewCalendar.getHolidaysOnDate()` returns "Erev Rosh Hashana" on 29 Elul — substring matching conflates erev with the actual day.

### Testing

Tests use **Vitest** + **jsdom** + **@testing-library/react**. Test files sit alongside source files (`*.test.ts`). Setup file: `src/setupTests.ts`.

### Design docs

Full design spec and task list are in `documentation/design.md` and `documentation/tasks.md`. The implementation plan is in `documentation/implementation_plan.md`.
