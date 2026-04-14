import { AppConfig } from '../types';

export const defaultConfig: AppConfig = {
  location: {
    name: 'כפר חב"ד',
    latitude: 31.9867,
    longitude: 34.8503,
    elevation: 60,
    timezone: 'Asia/Jerusalem',
    chabadLocationId: 704
  },
  zmanimSource: 'chabad',
  candleLightingMinutes: 30,
  havdalahMinutes: 42,
  locale: 'he',
  nusach: 'chabad',
  customMinyanTimes: {
    shacharit_weekday: '06:30',
    shacharit_shabbat: '09:30',
    mincha: null,
    maariv: null
  },
  theme: 'auto'
};
