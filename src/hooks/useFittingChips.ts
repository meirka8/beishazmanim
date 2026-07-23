import { useEffect, useRef, useState } from "react";

export interface ChipFootprint {
  /** Fixed pixel footprint of a single chip - text/icons never shrink to fit more in. */
  width: number;
  height: number;
  gap: number;
}

interface UseFittingChipsResult<T> {
  containerRef: React.RefObject<HTMLDivElement>;
  visibleItems: T[];
}

/**
 * Measures the container via ResizeObserver and returns however many of the priority-ordered
 * `items` currently fit at a fixed chip footprint - the "drop chips, don't shrink text" resize
 * strategy, driven by height in a short-wide container and by width in a narrow-tall one.
 */
export function useFittingChips<T>(items: T[], footprint: ChipFootprint): UseFittingChipsResult<T> {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visibleCount, setVisibleCount] = useState(items.length);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = (width: number, height: number) => {
      const columns = Math.max(1, Math.floor((width + footprint.gap) / (footprint.width + footprint.gap)));
      const rows = Math.max(1, Math.floor((height + footprint.gap) / (footprint.height + footprint.gap)));
      setVisibleCount(columns * rows);
    };

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) measure(entry.contentRect.width, entry.contentRect.height);
    });
    observer.observe(el);
    measure(el.clientWidth, el.clientHeight);

    return () => observer.disconnect();
  }, [footprint.width, footprint.height, footprint.gap]);

  return { containerRef, visibleItems: items.slice(0, Math.min(visibleCount, items.length)) };
}
