import { useEffect, useState } from "react";
import type { RuntimeConfig } from "../config/runtimeConfig";
import { fetchZmanimDay } from "../services/zmanimFeed";
import type { ZmanimDay } from "../types/zmanim";

/** Periodic refetch in case a transient network/proxy failure needs retrying before the next midnight rollover. */
const POLL_INTERVAL_MS = 30 * 60 * 1000;

export interface UseZmanimResult {
  day: ZmanimDay | null;
  loading: boolean;
  error: Error | null;
}

export function useZmanim(config: Pick<RuntimeConfig, "locationId" | "locationType">): UseZmanimResult {
  const [day, setDay] = useState<ZmanimDay | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    let midnightTimeoutId: ReturnType<typeof setTimeout>;

    async function load() {
      try {
        const result = await fetchZmanimDay(config);
        if (!cancelled) {
          setDay(result);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    function scheduleNextMidnightRefresh() {
      const now = new Date();
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 1, 0);
      midnightTimeoutId = setTimeout(() => {
        load();
        scheduleNextMidnightRefresh();
      }, nextMidnight.getTime() - now.getTime());
    }

    load();
    scheduleNextMidnightRefresh();
    const pollIntervalId = setInterval(load, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearTimeout(midnightTimeoutId);
      clearInterval(pollIntervalId);
    };
  }, [config.locationId, config.locationType]);

  return { day, loading, error };
}
