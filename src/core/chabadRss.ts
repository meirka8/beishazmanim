import { ZmanimDay } from '../types';

export async function fetchChabadZmanim(locationId: number, date?: Date): Promise<ZmanimDay | null> {
  const proxyUrl = 'https://api.allorigins.win/raw?url=';
  let targetUrl = `https://www.chabad.org/tools/rss/zmanim.xml?locationId=${locationId}&locationType=1&bDef=0`;
  
  if (date) {
    // Format mm/dd/yyyy
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const yyyy = date.getFullYear();
    targetUrl += `&date=${mm}/${dd}/${yyyy}`;
  }

  const cacheKey = `chabad_zmanim_${locationId}_${date ? date.toISOString().split('T')[0] : 'today'}`;
  const cached = localStorage.getItem(cacheKey);
  
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.timestamp < 48 * 60 * 60 * 1000) {
        // Re-hydrate dates
        parsed.data.date = new Date(parsed.data.date);
        for (const z of parsed.data.zmanim) {
           z.time = new Date(z.time);
        }
        if (parsed.data.candleLighting) parsed.data.candleLighting = new Date(parsed.data.candleLighting);
        if (parsed.data.shabbatEnd) parsed.data.shabbatEnd = new Date(parsed.data.shabbatEnd);
        if (parsed.data.fastStart) parsed.data.fastStart = new Date(parsed.data.fastStart);
        if (parsed.data.fastEnd) parsed.data.fastEnd = new Date(parsed.data.fastEnd);
        return parsed.data;
      }
    } catch (e) {
      // invalid cache
    }
  }

  try {
    const response = await fetch(proxyUrl + encodeURIComponent(targetUrl));
    if (!response.ok) return null;
    
    const xmlText = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'application/xml');
    
    // Check for parse error
    if (doc.querySelector('parsererror')) return null;

    // RSS parsing not yet implemented — return null to fallback to hebcal local computation.
    // A real implementation would parse the XML items into ZmanEntry objects.
    return null;

  } catch (error) {
    console.error('Failed to fetch Chabad zmanim:', error);
    return null;
  }
}
