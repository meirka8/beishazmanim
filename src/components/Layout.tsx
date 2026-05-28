import React from 'react';
import { useTime } from '../hooks/useTime';
import { useInfoscreenData } from '../hooks/useInfoscreenData';
import { defaultConfig } from '../config/defaultConfig';

import { Header } from './Header';
import { Footer } from './Footer';
import { PeriodBanner } from './PeriodBanner';
import { ZmanimPanel } from './ZmanimPanel';
import { TefillahPanel } from './TefillahPanel';
import { BackgroundTexture, SeasonalAccent, getSeasonFromPeriods } from './decorative';

export const Layout: React.FC = () => {
  const currentTime = useTime(1000);
  const {
    zmanimDay,
    hdateInfo,
    parsha,
    inserts,
    tachanunShacharit,
    tachanunMincha,
    periods
  } = useInfoscreenData(currentTime, defaultConfig);

  if (!zmanimDay || !hdateInfo) {
    return (
      <div className="min-h-screen bg-background flex text-primary items-center justify-center font-display-he" style={{ fontSize: '48px' }}>
         טוען נתונים...
      </div>
    );
  }

  return (
    <div
      className="min-h-[1080px] min-w-[1920px] w-screen h-screen overflow-hidden flex flex-col bg-background text-primary relative"
      dir="rtl"
    >
      <BackgroundTexture />

      <PeriodBanner periods={periods} />

      <Header locationName={defaultConfig.location.name} hebrewDate={hdateInfo.hdate.render('he-x-NoNikud')} />

      {/* Content — editorial two-column layout */}
      <main
        className="flex-1 grid grid-cols-12 overflow-hidden"
        style={{ padding: '0 5vw', gap: '3vw' }}
      >
         {/* Right: Narrative column (55%) */}
         <div className="col-span-7 h-full py-4 overflow-hidden">
            <TefillahPanel
                parsha={parsha}
                inserts={inserts}
                tachanunShacharit={tachanunShacharit}
                tachanunMincha={tachanunMincha}
            />
         </div>

         {/* Left: Data column (45%) */}
         <div className="col-span-5 h-full py-4 overflow-hidden">
            <ZmanimPanel
                zmanimDay={zmanimDay}
                currentTime={currentTime}
            />
         </div>
      </main>

      <Footer
        specialShabbat={parsha?.specialShabbatHe}
        shabbatEnd={zmanimDay.shabbatEnd}
      />

      <SeasonalAccent season={getSeasonFromPeriods(periods)} className="fixed bottom-4 left-4 w-24 h-24" />
    </div>
  );
};
