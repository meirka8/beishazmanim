# Shul Infoscreen Implementation Plan

Based on the provided `design.md` and `tasks.md`, we will implement a React-based single-page web application to run full-screen on a wall-mounted display in a synagogue.

## Proposed Changes

We will scaffold a Vite + React + TypeScript project in the `beishazmanim` directory and implement the following phases:

### Phase 0: Project Setup
- Initialize Vite project with React and TypeScript.
- Setup Tailwind CSS with custom themes (weekday, shabbat, fast).
- Configure Vitest and Playwright.
- Define shared TypeScript interfaces (`src/types/index.ts`).

### Phase 1: Core Halachic Logic Engine
- `hebrewCalendar.ts`: Wrapper around `@hebcal/core`.
- `parshaService.ts`: Determine weekly parsha and special readings.
- `tefillahEngine.ts`: Tachanun rules, tefillah inserts (Ya'aleh V'Yavo, etc.).
- `periodDetector.ts`: Omer, Chol HaMoed, special periods.
- `specialShabbatDetector.ts`: Special Shabbat handling.

### Phase 2: Zmanim Data Layer
- `zmanimService.ts`: Local zmanim computation using `@hebcal/core`.
- Chabad RSS fetcher: Fetch and cache authoritative zmanim from Chabad.org.
- Zmanim merger: Fallback logic between local compute and RSS.

### Phase 3: Theme Engine
- `themeEngine.ts`: Logic to switch between weekday, shabbat, yomtov, and fast themes.

### Phase 4: UI Components
- Layout: `InfoScreen.tsx`, `Header.tsx`, `Footer.tsx`.
- Panels: `ParshaPanel.tsx`, `ZmanimPanel.tsx`, `TefillahNotes.tsx`, `PeriodInfo.tsx`, `NextZman.tsx`.
- Common/Decorative: `Clock.tsx`, icons, candles, finials.

### Phase 5: Hooks & Integration
- State management hooks (`useCurrentTime`, `useZmanim`, `useNextZman`, `useOrientation`, `useTheme`).

### Phase 6: Halachic Day Boundary
- Logic for handling sunset and advancing to the next Hebrew date.

### Phase 7: Admin Panel
- `Admin.tsx`: Configuration page for setting location, zmanim source, minutes offset, etc.

### Phase 8: Offline & PWA
- Service worker and caching setup for offline resilience.

### Phase 9: Animations & Polish
- Subtle CSS animations (candle flicker, clock colon fade).

### Phase 10: End-to-End Tests
- E2E tests validating layout, responsive scenarios, and full day transitions using mock timers.

### Phase 11: End-of-Project tasks
- Amend `README.md` with instructions.
- Provide any kiosk setup scripts.

## User Review Required

> [!NOTE]
> The requirements in `design.md` and `tasks.md` are comprehensive. Since this is an extensive build, I will work through this iteratively and execute according to the tasks provided.

Are you ready for me to begin Phase 0 (Project Setup)?
