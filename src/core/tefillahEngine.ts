import { HDate, Event, flags, HebrewCalendar } from '@hebcal/core';
import { HalachicDateInfo, getHolidays } from './hebrewCalendar';

export interface TachanunStatus {
  say: boolean;
  reason?: string;
}

export interface TefillahInserts {
  yaalehVyavo: boolean;
  alHanissim: boolean;
  hallel: 'full' | 'half' | null;
  mashivHaruach: boolean;
  vtenTalUmatar: boolean;
  aneinu: boolean;
}

export function shouldSayTachanun(
  hdate: HDate,
  tefillah: 'shacharit' | 'mincha',
  nusach: string = 'chabad'
): TachanunStatus {
  // Shabbat and Chol HaMoed / Yom Tov
  if (hdate.getDay() === 6) return { say: false, reason: 'שבת' };

  const events = getHolidays(hdate);
  for (const ev of events) {
    const d = ev.getDesc();
    if (d.includes('Yom Kippur')) return { say: false, reason: 'יום כיפור' };
    if (d.includes('Rosh Hashana')) return { say: false, reason: 'ראש השנה' };
  }

  const mask = events.reduce((acc, ev) => acc | ev.getFlags(), 0);
  if (mask & flags.CHAG) return { say: false, reason: 'יום טוב' };
  if (mask & flags.CHOL_HAMOED) return { say: false, reason: 'חול המועד' };
  if (mask & flags.ROSH_CHODESH) return { say: false, reason: 'ראש חודש' };

  // Common single days
  const month = hdate.getMonth();
  const day = hdate.getDate();

  if (month === 1) return { say: false, reason: 'חודש ניסן' }; // Month of Nissan
  if (month === 8 && day === 25) return { say: false, reason: 'חנוכה' }; // Chanukah check simplifies later maybe, let's use events
  
  if (events.some(e => e.getDesc().includes('Chanukah'))) return { say: false, reason: 'חנוכה' };
  if (events.some(e => e.getDesc().includes('Purim'))) return { say: false, reason: 'פורים' };
  if (events.some(e => e.getDesc().includes('Tu BiShvat'))) return { say: false, reason: 'ט״ו בשבט' };
  if (events.some(e => e.getDesc().includes('Lag BaOmer'))) return { say: false, reason: 'ל״ג בעומר' };
  if (day === 15 && month === 5) return { say: false, reason: 'ט״ו באב' }; // Tu B'Av

  if (month === 6 && day === 29) return { say: false, reason: 'ערב ראש השנה' };
  if (month === 7 && day === 9) return { say: false, reason: 'ערב יום כיפור' };

  if (events.some(e => e.getDesc().includes('Isru Chag'))) return { say: false, reason: 'אסרו חג' };
  
  // Chabad rules
  if (nusach === 'chabad') {
    if (month === 7 && day >= 9 && day <= 13) return { say: false, reason: 'בין יום כיפור לסוכות' };
    if (month === 3 && day >= 1 && day <= 5) return { say: false, reason: 'מתחילת סיון עד שבועות' };
    if (month === 9 && day === 19) return { say: false, reason: 'י״ט כסלו' };
    if (month === 9 && day === 20) return { say: false, reason: 'כ׳ כסלו' };
    if (month === 4 && (day === 12 || day === 13)) return { say: false, reason: 'י״ב-י״ג תמוז' };
    
    if (tefillah === 'mincha' && month === 5 && day >= 15 && day <= 29) {
      // Actually Chabad doesn't say Tachanun at Mincha starting from 15 Av usually?
      // "15–29 Av Mincha only (Chabad)" from design document.
      return { say: false, reason: 'מנחה - חצי שני של אב' };
    }
  }

  // Erev Shavuot for all if not Chabad
  if (month === 3 && day === 5) return { say: false, reason: 'ערב שבועות' };

  // Mincha specifics
  if (tefillah === 'mincha') {
    if (hdate.getDay() === 5) return { say: false, reason: 'מנחה ערב שבת' };
    
    const tomorrowClass = hdate.next();
    const tomorrowEvents = getHolidays(tomorrowClass);
    if (tomorrowEvents.some(e => e.getFlags() & flags.ROSH_CHODESH)) {
      return { say: false, reason: 'מנחה ערב ראש חודש' };
    }
    if (tomorrowEvents.some(e => e.getFlags() & flags.CHAG)) {
      return { say: false, reason: 'מנחה ערב יום טוב' };
    }
  }

  return { say: true };
}

export function getTefillahInserts(hdate: HDate, inIsrael: boolean = true): TefillahInserts {
  const events = getHolidays(hdate);
  const mask = events.reduce((acc, ev) => acc | ev.getFlags(), 0);
  const isRC = !!(mask & flags.ROSH_CHODESH);
  const isCHM = !!(mask & flags.CHOL_HAMOED);
  const chanukah = events.some(e => e.getDesc().includes('Chanukah'));
  const purim = events.some(e => e.getDesc().includes('Purim') && !e.getDesc().includes('Katan')); // assuming Purim, not Shushan Purim exclusively, but basically 14/15 Adar

  const yV = isRC || isCHM; // we assume Yaaleh Vyavo is yes for these. For Yom Tov, it's mentioned but whole amidah is different.

  let hallel: 'full' | 'half' | null = null;
  const month = hdate.getMonth();
  const day = hdate.getDate();

  if (chanukah) hallel = 'full';
  else if (mask & flags.ROSH_CHODESH) hallel = 'half';
  else if (month === 1) { // Nissan
    if (day === 15) hallel = 'full'; // Pesach day 1
    else if (day > 15 && day <= 21) hallel = 'half'; // Chol HaMoed + day 7
    if (!inIsrael && day === 16) hallel = 'full'; // Pesach day 2 outside Israel
    if (!inIsrael && day === 22) hallel = 'half'; // Pesach day 8
  }
  else if (month === 7) { // Tishrei
    if (day >= 15 && day <= 21) hallel = 'full'; // Sukkot
    if (day === 22) hallel = 'full'; // Shmini Atzeret
    if (!inIsrael && day === 23) hallel = 'full'; // Simchat Torah
  }
  else if (month === 3 && (day === 6 || (!inIsrael && day === 7))) { // Sivan (Shavuot)
    hallel = 'full';
  }

  // Mashiv HaRuach: from Shmini Atzeret Musaf to Pesach day 1 Musaf
  // Here we just indicate TRUE if the day generally says it in Shacharit/Mincha/Maariv.
  // Actually, we transition at Musaf. It's complex to represent at the day level without time.
  // We'll approximate: 22 Tishrei (Shmini Atzeret) until 15 Nissan.
  let mashivHaruach = false;
  // Year boundaries: Tishrei 22 -> Elul 29, Tishrei 1 -> Nissan 14
  if (month === 7 && day >= 22) mashivHaruach = true;
  else if (month > 7 && month !== 1) mashivHaruach = true; // Cheshvan(8), Kislev(9), Tevet(10), Shvat(11), Adar(12), Adar II(13)
  else if (month === 1 && day < 15) mashivHaruach = true;

  // Vten Tal Umatar:
  // In Israel: 7 Cheshvan to Pesach.
  // Out of Israel: varying... but say yes for winter.
  let vtenTalUmatar = false;
  if (inIsrael) {
    if (month === 8 && day >= 7) vtenTalUmatar = true;
    else if (month > 8 && month !== 1) vtenTalUmatar = true;
    else if (month === 1 && day < 15) vtenTalUmatar = true;
  } else {
    // Standard Dec 4/5 logic is complex, approximating
    if (month === 10 || month === 11 || month === 12 || month === 13 || (month === 1 && day < 15)) vtenTalUmatar = true;
  }

  // Fast days
  const aneinu = events.some(e => e.getDesc().includes('Ta\'anit') || e.getDesc().includes('Tzom'));

  return {
    yaalehVyavo: yV,
    alHanissim: chanukah || purim,
    hallel,
    mashivHaruach,
    vtenTalUmatar,
    aneinu
  };
}
