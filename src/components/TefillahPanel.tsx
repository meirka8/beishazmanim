import React from 'react';
import type { ParshaInfo } from '../types';
import type { TefillahInserts, TachanunStatus } from '../core/tefillahEngine';
import { TorahFinials } from './decorative';

interface TefillahPanelProps {
  parsha: ParshaInfo | null;
  inserts: TefillahInserts | null;
  tachanunShacharit: TachanunStatus | null;
  tachanunMincha: TachanunStatus | null;
}

export const TefillahPanel: React.FC<TefillahPanelProps> = ({
  parsha, inserts, tachanunShacharit, tachanunMincha
}) => {
  return (
    <div className="flex flex-col h-full" style={{ gap: '3vh' }}>

      {/* Parsha card */}
      <div className="border border-accent/30 rounded-sm bg-surface-container/30" style={{ padding: '2.5rem' }}>
        <h2
          className="font-display-he text-primary border-b border-accent/30"
          style={{ fontSize: '36px', lineHeight: '42px', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}
        >
          פרשת השבוע
        </h2>
        <div className="flex items-center justify-center gap-6" style={{ padding: '1rem 0' }}>
          <TorahFinials side="right" className="text-accent" />
          <div className="font-display-he text-accent" style={{ fontSize: '72px', lineHeight: '84px' }}>
            {parsha?.nameHe || 'אין פרשה'}
          </div>
          <TorahFinials side="left" className="text-accent" />
        </div>
        {parsha?.specialShabbatHe && (
          <div className="text-center" style={{ marginTop: '0.75rem' }}>
            <span
              className="font-display-he text-secondary border border-outline/30 rounded-sm inline-block"
              style={{ fontSize: '28px', padding: '0.25rem 1.5rem' }}
            >
              {parsha.specialShabbatHe}
            </span>
          </div>
        )}
      </div>

      {/* Tefillah inserts card */}
      <div className="border border-accent/30 rounded-sm bg-surface-container/30 flex-1 flex flex-col" style={{ padding: '2.5rem' }}>
        <h2
          className="font-display-he text-primary border-b border-accent/30"
          style={{ fontSize: '36px', lineHeight: '42px', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}
        >
          הוספות בתפילה
        </h2>

        <div className="grid grid-cols-2 flex-1" style={{ gap: '1rem' }}>
          {inserts?.yaalehVyavo && <InsertBadge text="יעלה ויבוא" />}
          {inserts?.alHanissim && <InsertBadge text="על הניסים" />}
          {inserts?.hallel === 'full' && <InsertBadge text="הלל שלם" />}
          {inserts?.hallel === 'half' && <InsertBadge text="חצי הלל" />}
          {inserts?.mashivHaruach && <InsertBadge text="משיב הרוח" />}
          {inserts?.vtenTalUmatar && <InsertBadge text="ותן טל ומטר" />}
          {inserts?.aneinu && <InsertBadge text="עננו" />}
        </div>

        {/* Tachanun status */}
        <div className="border-t border-accent/30 flex flex-col" style={{ marginTop: '1.5rem', paddingTop: '1.5rem', gap: '0.75rem' }}>
          <TachanunRow label="תחנון (שחרית)" status={tachanunShacharit} />
          <TachanunRow label="תחנון (מנחה)" status={tachanunMincha} />
        </div>
      </div>
    </div>
  );
};

const InsertBadge: React.FC<{ text: string }> = ({ text }) => (
  <div
    className="flex items-center justify-center border border-accent/30 rounded-sm bg-accent/[0.06]"
    style={{ padding: '1rem' }}
  >
    <span className="font-display-he text-accent" style={{ fontSize: '28px' }}>{text}</span>
  </div>
);

const TachanunRow: React.FC<{ label: string; status: TachanunStatus | null }> = ({ label, status }) => (
  <div
    className="flex justify-between items-center bg-primary/[0.03] rounded-sm"
    style={{ padding: '0.75rem 1rem', fontSize: '24px' }}
  >
    <span className="font-display-he text-primary">{label}</span>
    <span
      className={`font-label rounded-sm ${status?.say ? 'text-olive bg-olive/10' : 'text-highlight bg-highlight/10'}`}
      style={{ fontSize: '18px', padding: '0.25rem 0.75rem' }}
    >
      {status?.say ? 'אומרים' : `אין אומרים (${status?.reason})`}
    </span>
  </div>
);
