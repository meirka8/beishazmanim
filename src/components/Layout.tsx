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
  const currentTime = useTime(1000); // update every second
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
      <div className="min-h-screen bg-background flex text-primary items-center justify-center text-4xl">
         טוען נתונים...
      </div>
    );
  }

  return (
    <div className="min-h-[1080px] min-w-[1920px] w-screen h-screen overflow-hidden flex flex-col font-sans transition-colors duration-1000 bg-background text-primary relative" dir="rtl">
      <BackgroundTexture />

      {/* Top Banner (Optional conditionally) */}
      <PeriodBanner periods={periods} />

      {/* Header */}
      <Header locationName={defaultConfig.location.name} hebrewDate={hdateInfo.hdate.render('he-x-NoNikud')} />

      {/* Content Area */}
      <main className="flex-1 p-8 grid grid-cols-12 gap-8 h-[calc(100vh-140px)]">
         
         {/* Right Side: Tefillah Notes & Info */}
         <div className="col-span-7 h-full">
            <TefillahPanel 
                parsha={parsha}
                inserts={inserts}
                tachanunShacharit={tachanunShacharit}
                tachanunMincha={tachanunMincha}
            />
         </div>

         {/* Left Side: Zmanim display */}
         <div className="col-span-5 h-full">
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

      {/* Seasonal watermark */}
      <SeasonalAccent season={getSeasonFromPeriods(periods)} className="fixed bottom-4 left-4 w-24 h-24" />
    </div>
  );
};
