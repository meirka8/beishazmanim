export interface AppConfig {
  location: {
    name: string;
    latitude: number;
    longitude: number;
    elevation: number;
    timezone: string;
    chabadLocationId: number;
  };
  zmanimSource: 'chabad' | 'hebcal' | 'both';
  candleLightingMinutes: number;
  havdalahMinutes: number;
  locale: 'he' | 'en' | 'he-en';
  nusach: 'chabad' | 'ashkenaz' | 'sefard' | 'edot_hamizrach';
  customMinyanTimes: {
    shacharit_weekday: string | null;
    shacharit_shabbat: string | null;
    mincha: string | null;
    maariv: string | null;
  };
  theme: 'auto' | 'light' | 'dark';
}

export interface ZmanEntry {
  name: string;
  nameHe: string;
  time: Date;
  icon?: string;
  category: 'morning' | 'afternoon' | 'evening' | 'night';
}

export interface ZmanimDay {
  date: Date;
  hebrewDate: string;
  zmanim: ZmanEntry[];
  candleLighting?: Date;
  shabbatEnd?: Date;
  fastStart?: Date;
  fastEnd?: Date;
}

export interface TefillahStatus {
  tachanun: {
    shacharit: boolean;
    mincha: boolean;
    reason?: string;
  };
  yapiInsert: 'yaaleh_vyavo' | 'al_hanissim' | null;
  hallel: 'full' | 'half' | null;
  mashivHaruach: boolean;
  vtenTalUmatar: boolean;
  aneinu: boolean;
  birkatKohanim: boolean;
}

export interface PeriodInfo {
  omer?: {
    day: number;
    weeksAndDays: string;
    sefirah: string;
    sefirahHe: string;
  };
  cholHamoed?: {
    festival: 'pesach' | 'sukkot';
    dayNumber: number;
  };
  specialPeriod?: string;
  chanukahCandle?: number;
}

export interface ParshaInfo {
  name: string;
  nameHe: string;
  isDouble: boolean;
  specialShabbat?: string;
  specialShabbatHe?: string;
}

export type ThemeMode = 'weekday' | 'shabbat' | 'yomtov' | 'fast';
