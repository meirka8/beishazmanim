import { Zmanim, GeoLocation, HDate } from '@hebcal/core';
import { AppConfig, ZmanimDay, ZmanEntry } from '../types';
import { getHebrewDate } from './hebrewCalendar';

export function computeLocalZmanim(date: Date, config: AppConfig): ZmanimDay {
  const gloc = new GeoLocation(
    config.location.name,
    config.location.latitude,
    config.location.longitude,
    config.location.elevation || 0,
    config.location.timezone
  );

  const zmanimCalc = new Zmanim(gloc, date, true);

  const zmanim: ZmanEntry[] = [];

  const addZman = (name: string, nameHe: string, time: Date | null, category: ZmanEntry['category'], icon?: string) => {
    if (time) {
      zmanim.push({ name, nameHe, time, category, icon });
    }
  };

  addZman('Dawn (Alot)', 'עלות השחר', zmanimCalc.alotHaShachar(), 'morning');
  addZman('Misheyakir', 'משיכיר', zmanimCalc.misheyakir(), 'morning');
  addZman('Sunrise', 'הנץ החמה', zmanimCalc.sunrise(), 'morning', 'sunrise');
  addZman('Latest Shema', 'סוף זמן ק״ש', zmanimCalc.sofZmanShma(), 'morning');
  addZman('Latest Shacharit', 'סוף זמן תפילה', zmanimCalc.sofZmanTfilla(), 'morning');
  addZman('Midday (Chatzot)', 'חצות היום', zmanimCalc.chatzot(), 'afternoon');
  addZman('Mincha Gedolah', 'מנחה גדולה', zmanimCalc.minchaGedola(), 'afternoon');
  addZman('Mincha Ketanah', 'מנחה קטנה', zmanimCalc.minchaKetana(), 'afternoon');
  addZman('Plag HaMincha', 'פלג המנחה', zmanimCalc.plagHaMincha(), 'afternoon');
  addZman('Sunset', 'שקיעה', zmanimCalc.sunset(), 'evening', 'sunset');
  addZman('Nightfall (Tzeit)', 'צאת הכוכבים', zmanimCalc.tzeit(), 'night', 'stars');
  addZman('Midnight', 'חצות הלילה', zmanimCalc.chatzotNight(), 'night');

  let candleLighting: Date | undefined;
  let shabbatEnd: Date | undefined;
  let fastStart: Date | undefined;
  let fastEnd: Date | undefined;

  const hdateInfo = getHebrewDate(date);
  
  // Friday candle lighting
  if (hdateInfo.dayOfWeek === 5) { // Friday
    candleLighting = zmanimCalc.sunsetOffset(-config.candleLightingMinutes);
  } else if (hdateInfo.holidays.some(e => e.getDesc().includes('Erev Yom Tov'))) {
    candleLighting = zmanimCalc.sunsetOffset(-config.candleLightingMinutes);
  }

  // Shabbat / Yom Tov End
  if (hdateInfo.dayOfWeek === 6 || hdateInfo.holidays.some(e => e.getFlags() & 1 /* CHAG */)) {
    shabbatEnd = zmanimCalc.sunsetOffset(config.havdalahMinutes);
  }

  // Fasts
  const isFast = hdateInfo.holidays.some(e => e.getDesc().includes('Tzom') || e.getDesc().includes('Ta\'anit') || e.getDesc().includes('Asara B') || e.getDesc().includes('Purim') && e.getDesc().includes('Ta\'anit') /* Wait, Ta'anit Esther is handled if includes Ta'anit. And Yom Kippur? Yom Kippur is not a standard fast in events if it is a CHAG. */);
  if (isFast) {
    fastStart = zmanimCalc.alotHaShachar();
    fastEnd = zmanimCalc.tzeit(); // End of fast depends, usually tzeit
  }
  if (hdateInfo.holidays.some(e => e.getDesc().includes('Yom Kippur'))) {
      fastStart = zmanimCalc.sunsetOffset(-config.candleLightingMinutes); // Wait, YK begins erev... but for YK the day itself is the fast
      fastEnd = zmanimCalc.sunsetOffset(config.havdalahMinutes);
  }
  // If it's Tisha B'Av, starts sunset previous day. But usually fastStart means that day's specific starting, or the fast is 24/25 hours. For Infoscreen we only show fast start if it starts in the morning.
  const isTishaBav = hdateInfo.holidays.some(e => e.getDesc() === 'Tisha B\'Av');
  if (isTishaBav) {
      fastStart = undefined; // Started previous evening
  }

  // Erev Pesach times
  const isErevPesach = hdateInfo.month === 'Nisan' && hdateInfo.day === 14;
  if (isErevPesach) {
      // Latest chametz eating: 4 shaos zmaniyos (sofZmanTfilla GRA is exactly 4 hours)
      // Actually GRA sof zman tfilla is 4 shaos.
      const chametzEating = zmanimCalc.sofZmanTfilla();
      // Latest chametz burning: 5 shaos zmaniyos.
      // Easiest approximation is 1 hour after eating. Or sunrise + 5 * (sunset-sunrise)/12
      const sr = zmanimCalc.sunrise().getTime();
      const ss = zmanimCalc.sunset().getTime();
      const shaahZmanis = (ss - sr) / 12;
      const chametzBurning = new Date(sr + (5 * shaahZmanis));

      addZman('Latest Chametz Eating', 'סוף זמן אכילת חמץ', chametzEating, 'morning');
      addZman('Latest Chametz Burning', 'סוף זמן ביעור חמץ', chametzBurning, 'morning');
  }

  zmanim.sort((a, b) => a.time.getTime() - b.time.getTime());

  return {
    date,
    hebrewDate: hdateInfo.hdate.toString(),
    zmanim,
    candleLighting,
    shabbatEnd,
    fastStart: fastStart && !isTishaBav ? fastStart : undefined,
    fastEnd
  };
}
