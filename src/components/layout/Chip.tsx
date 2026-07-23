import type { Zman } from "../../types/zmanim";
import { PeriodIcon } from "../icons/PeriodIcon";

export function Chip({ zman }: { zman: Zman }) {
  return (
    <div className="flex items-center justify-between gap-3 bg-surface-container-low p-4">
      <div className="flex flex-col">
        <span className="text-[16px] font-bold text-on-surface-variant">{zman.labelHe}</span>
        <span className="font-display text-[34px] font-bold leading-none tabular-nums text-on-surface">
          {zman.time.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit", hour12: false })}
        </span>
      </div>
      <PeriodIcon iconKey={zman.iconKey} className="h-8 w-8 shrink-0 text-primary-container/60" />
    </div>
  );
}
