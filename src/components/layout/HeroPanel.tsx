import { Info } from "lucide-react";
import type { PeriodInfo, TefillahNote } from "../../types/zmanim";
import { PeriodIcon } from "../icons/PeriodIcon";

interface HeroPanelProps {
  periodInfo: PeriodInfo;
  tefillahNotes: TefillahNote[];
  now: Date;
}

function formatDuration(ms: number): string {
  const totalMinutes = Math.max(0, Math.round(ms / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours} שעות ו-${minutes} דקות` : `${minutes} דקות`;
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function HeroPanel({ periodInfo, tefillahNotes, now }: HeroPanelProps) {
  const { next, label, progress, msRemaining, iconKey } = periodInfo;

  return (
    <section className="relative flex flex-1 flex-col overflow-hidden border-t-4 border-primary-container bg-surface-container-high p-6">
      <h2 className="mb-4 font-headline text-[56px] font-extrabold leading-tight text-primary">
        {label || " "}
      </h2>

      {tefillahNotes.length > 0 && (
        <div className="relative mb-4 overflow-hidden border-e-4 border-primary-container bg-surface-container-highest p-6">
          <h3 className="relative z-10 mb-3 text-[22px] font-bold text-primary-container">הערות לתפילה</h3>
          <ul className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2 text-[22px] font-bold text-on-surface">
            {tefillahNotes.map((note) => (
              <li key={note.id} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                {note.text}
              </li>
            ))}
          </ul>
          <Info
            className="pointer-events-none absolute -bottom-4 -start-4 h-32 w-32 text-primary-container/10"
            aria-hidden="true"
          />
        </div>
      )}

      <div className="mt-auto">
        <div className="mb-4 flex items-end justify-between">
          <span className="font-display text-[100px] font-black leading-none tabular-nums text-on-surface">
            {next ? formatClock(next.time) : formatClock(now)}
          </span>
          <PeriodIcon iconKey={iconKey} className="h-20 w-20 text-primary-container/40" strokeWidth={1.5} />
        </div>
        {next && msRemaining !== null && (
          <>
            <div className="mb-1 flex justify-between text-[18px] font-bold text-on-surface-variant">
              <span>נותר זמן</span>
              <span>{formatDuration(msRemaining)}</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-surface-container-lowest">
              <div
                className="h-full rounded-full bg-primary-container"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
