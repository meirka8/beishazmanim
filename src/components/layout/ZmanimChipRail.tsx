import { useFittingChips } from "../../hooks/useFittingChips";
import type { Zman } from "../../types/zmanim";
import { Chip } from "./Chip";

const CHIP_FOOTPRINT = { width: 260, height: 92, gap: 2 };

interface ZmanimChipRailProps {
  zmanim: Zman[];
  className?: string;
}

/**
 * A priority-ordered, auto-fitting chip grid: fewer rows fit in a short container (portrait,
 * below the hero), fewer columns fit in a narrow one (landscape, left sidebar) - chips are
 * dropped to fit, never shrunk.
 */
export function ZmanimChipRail({ zmanim, className }: ZmanimChipRailProps) {
  const { containerRef, visibleItems } = useFittingChips(zmanim, CHIP_FOOTPRINT);

  return (
    <div
      ref={containerRef}
      dir="rtl"
      className={`grid gap-[2px] overflow-hidden bg-outline-variant/30 ${className ?? ""}`}
      style={{
        gridTemplateColumns: `repeat(auto-fill, minmax(${CHIP_FOOTPRINT.width}px, 1fr))`,
        gridAutoRows: `${CHIP_FOOTPRINT.height}px`,
      }}
    >
      {visibleItems.map((zman) => (
        <Chip key={zman.key} zman={zman} />
      ))}
    </div>
  );
}
