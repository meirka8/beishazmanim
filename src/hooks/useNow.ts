import { useEffect, useState } from "react";

/** Ticks once a second so time-dependent UI (clock, countdowns, progress bars) stays live. */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return now;
}
