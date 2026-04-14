import { AppConfig, ZmanimDay } from '../types';
import { computeLocalZmanim } from './zmanimService';
import { fetchChabadZmanim } from './chabadRss';

export async function getZmanim(date: Date, config: AppConfig): Promise<ZmanimDay> {
  const local = computeLocalZmanim(date, config);
  
  if (config.zmanimSource === 'hebcal') {
    return local;
  }
  
  if (config.zmanimSource === 'chabad' || config.zmanimSource === 'both') {
    const rss = await fetchChabadZmanim(config.location.chabadLocationId, date);
    if (rss) {
      // If "both", we could somehow merge them. For now, just prefer RSS if "chabad"
      // the application UI would need to handle "both".
      return rss;
    }
  }
  
  // Fallback
  return local;
}
