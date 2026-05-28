import { HDate } from '@hebcal/core';
import { PeriodInfo } from '../types';

const SEFIROT = [
  'חסד', 'גבורה', 'תפארת', 'נצח', 'הוד', 'יסוד', 'מלכות'
];
const SEFIROT_EN = [
  'Chesed', 'Gevurah', 'Tiferet', 'Netzach', 'Hod', 'Yesod', 'Malchut'
];

function getOmerInfo(day: number) {
  const weeks = Math.floor(day / 7);
  const days = day % 7;
  
  const wHe = weeks === 0 ? '' : weeks === 1 ? 'שבוע אחד' : `${weeks} שבועות`;
  const dHe = days === 0 ? '' : days === 1 ? 'יום אחד' : `${days} ימים`;

  let weeksAndDays = '';
  if (weeks === 0) {
      weeksAndDays = dHe;
  } else if (days === 0) {
      weeksAndDays = wHe;
  } else {
      weeksAndDays = `${wHe} ו${dHe}`;
  }

  const baseSefirah = SEFIROT[Math.floor((day - 1) / 7)];
  const subSefirah = SEFIROT[(day - 1) % 7];

  const baseSefirahEn = SEFIROT_EN[Math.floor((day - 1) / 7)];
  const subSefirahEn = SEFIROT_EN[(day - 1) % 7];

  return {
    day,
    weeksAndDays,
    sefirahHe: `${subSefirah} שבע${baseSefirah}`, // usually שֶׁבְּ, but simplistic no-nikud
    sefirah: `${subSefirahEn} she'b'${baseSefirahEn}`
  };
}

export function getActivePeriods(hdate: HDate, inIsrael: boolean = true): PeriodInfo {
  const month = hdate.getMonth();
  const day = hdate.getDate();
  const year = hdate.getFullYear();
  
  const info: PeriodInfo = {};

  // Omer
  const omerStart = new HDate(16, 1, year);
  const omerEnd = new HDate(5, 3, year);
  if (hdate.abs() >= omerStart.abs() && hdate.abs() <= omerEnd.abs()) {
    info.omer = getOmerInfo(hdate.abs() - omerStart.abs() + 1);
  }

  // Chol HaMoed
  if (month === 1) { // Nissan
    const firstCHM = inIsrael ? 16 : 17;
    const lastCHM = 20; // 21 is Shvi'i shel Pesach
    if (day >= firstCHM && day <= lastCHM) {
      info.cholHamoed = { festival: 'pesach', dayNumber: day - firstCHM + 1 };
    }
  } else if (month === 7) { // Tishrei
    const firstCHM = inIsrael ? 16 : 17;
    const lastCHM = 21; // Hoshana Rabbah is CHM day 6 or 5
    if (day >= firstCHM && day <= lastCHM) {
      info.cholHamoed = { festival: 'sukkot', dayNumber: day - firstCHM + 1 };
    }
  }

  // Three Weeks & Nine Days
  const tammuz17 = new HDate(17, 4, year);
  const av9 = new HDate(9, 5, year);
  if (hdate.abs() >= tammuz17.abs() && hdate.abs() <= av9.abs()) {
    info.specialPeriod = (month === 5 && day >= 1 && day <= 9) ? 'nine_days' : 'three_weeks';
  }

  // Aseret Yemei Teshuvah
  if (month === 7 && day >= 1 && day <= 10) {
    info.specialPeriod = 'aseret_yemei_teshuvah';
  }

  // Chanukah
  const chanukahStart = new HDate(25, 9, year);
  const chanukahEnd = chanukahStart.add(7, 'd');
  if (hdate.abs() >= chanukahStart.abs() && hdate.abs() <= chanukahEnd.abs()) {
    info.chanukahCandle = hdate.abs() - chanukahStart.abs() + 1;
  }

  // Shovavim (approximate: Tevet/Shvat weeks of Shemot-Mishpatim)
  // Typically starts after Chanukah/Tevet and ends near Adar depending on leap year
  if ((month === 10 && day >= 20) || month === 11 || (month === 12 && HDate.isLeapYear(year))) {
      // Actually Shovavim is tied to parshahs. We can check if `parsha` is between Shemot and Mishpatim.
      // Easiest approximation is to skip detailed logic unless needed, we can set 'shovavim' here.
      // Let's rely on week numbers or just leave it rough for now.
  }

  return info;
}
