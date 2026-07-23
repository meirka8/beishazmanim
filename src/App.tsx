import { useMemo } from "react";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { HeroPanel } from "./components/layout/HeroPanel";
import { ZmanimChipRail } from "./components/layout/ZmanimChipRail";
import { getRuntimeConfig } from "./config/runtimeConfig";
import { ANNOUNCEMENTS } from "./data/announcements.local";
import { useNow } from "./hooks/useNow";
import { useOrientation } from "./hooks/useOrientation";
import { useZmanim } from "./hooks/useZmanim";
import { getHebrewCalendarInfo } from "./services/hebrewCalendar";
import { detectPeriod } from "./services/periodDetector";
import { getTefillahNotes } from "./services/tefillahEngine";
import { ThemeProvider } from "./theme/ThemeProvider";

const runtimeConfig = getRuntimeConfig();

function CenteredMessage({ text }: { text: string }) {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-surface text-on-surface" dir="rtl">
      <p className="font-body text-[28px] font-bold">{text}</p>
    </div>
  );
}

export default function App() {
  const now = useNow();
  const orientation = useOrientation();
  const { day, loading, error } = useZmanim(runtimeConfig);

  const il = !runtimeConfig.diaspora;
  const dateKey = now.toDateString();
  const calendarInfo = useMemo(() => getHebrewCalendarInfo(now, il), [dateKey, il]);
  const tefillahNotes = useMemo(
    () => getTefillahNotes(calendarInfo.hdate, calendarInfo.todaysEvents, il, now),
    [calendarInfo, il],
  );
  const periodInfo = useMemo(() => detectPeriod(day?.zmanim ?? [], now), [day, now]);

  return (
    <ThemeProvider zmanimDay={day} now={now} themeOverride={runtimeConfig.themeOverride}>
      {!day && loading && <CenteredMessage text="טוען זמנים..." />}
      {!day && !loading && error && <CenteredMessage text="שגיאה בטעינת הזמנים. בודק שוב בקרוב..." />}
      {day && (
        <div
          className="flex h-screen w-screen flex-col overflow-hidden bg-surface font-body text-on-surface"
          dir="rtl"
        >
          <div className={`flex flex-1 overflow-hidden ${orientation === "portrait" ? "flex-col" : "flex-row"}`}>
            <div className="flex flex-1 flex-col overflow-hidden">
              <Header
                congregationName={runtimeConfig.congregationName}
                hebrewDateHe={calendarInfo.hebrewDateHe}
                parashaHe={calendarInfo.parashaHe}
                mevarchimHe={calendarInfo.mevarchimHe}
                now={now}
              />
              <HeroPanel periodInfo={periodInfo} tefillahNotes={tefillahNotes} now={now} />
              {orientation === "portrait" && <ZmanimChipRail zmanim={day.zmanim} className="min-h-0 flex-1" />}
            </div>
            {orientation === "landscape" && <ZmanimChipRail zmanim={day.zmanim} className="w-[360px] shrink-0" />}
          </div>
          <Footer announcements={ANNOUNCEMENTS} />
        </div>
      )}
    </ThemeProvider>
  );
}
