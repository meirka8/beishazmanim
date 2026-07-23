import { Clock } from "lucide-react";

interface HeaderProps {
  congregationName: string;
  hebrewDateHe: string;
  parashaHe: string;
  mevarchimHe: string | null;
  now: Date;
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function Header({ congregationName, hebrewDateHe, parashaHe, mevarchimHe, now }: HeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between border-b-2 border-outline-variant bg-surface px-6 py-4">
      <div className="flex flex-col">
        <h1 className="font-headline text-[40px] font-bold leading-tight text-primary">{congregationName}</h1>
        <p className="text-[20px] text-on-surface-variant">
          {parashaHe && `פרשת ${parashaHe}`}
          {mevarchimHe ? ` - ${mevarchimHe}` : ""}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <span className="text-[16px] font-bold text-on-surface-variant">{hebrewDateHe}</span>
          <span className="font-display text-[44px] font-bold leading-none tabular-nums text-primary-container">
            {formatClock(now)}
          </span>
        </div>
        <Clock className="h-9 w-9 text-primary" strokeWidth={1.75} aria-hidden="true" />
      </div>
    </header>
  );
}
