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
    <div className="flex flex-col h-full gap-6">
      
      {/* Parsha & Special Shabbat info */}
      <div className="bg-white/5 backdrop-blur-md rounded-2xl shadow-xl border border-primary/10 p-6">
         <h2 className="text-3xl font-bold text-primary mb-6 border-b border-primary/10 pb-3">פרשת השבוע</h2>
         <div className="flex items-center justify-center gap-4 py-4">
            <TorahFinials side="right" className="text-accent" />
            <div className="text-5xl font-extrabold text-accent drop-shadow-sm">
               {parsha?.nameHe || 'אין פרשה'}
            </div>
            <TorahFinials side="left" className="text-accent" />
            {parsha?.specialShabbatHe && (
               <div className="text-3xl font-bold text-secondary bg-primary/5 px-6 py-2 rounded-full mt-2">
                 {parsha.specialShabbatHe}
               </div>
            )}
         </div>
      </div>

      {/* Tefillah Inserts info */}
      <div className="bg-white/5 backdrop-blur-md rounded-2xl shadow-xl border border-primary/10 p-6 flex-1 flex flex-col">
         <h2 className="text-3xl font-bold text-primary mb-6 border-b border-primary/10 pb-3">הוספות בתפילה</h2>
         
         <div className="grid grid-cols-2 gap-4 flex-1">
            {inserts?.yaalehVyavo && <InsertBadge text="יעלה ויבוא" />}
            {inserts?.alHanissim && <InsertBadge text="על הניסים" />}
            {inserts?.hallel === 'full' && <InsertBadge text="הלל שלם" />}
            {inserts?.hallel === 'half' && <InsertBadge text="חצי הלל" />}
            {inserts?.mashivHaruach && <InsertBadge text="משיב הרוח" />}
            {inserts?.vtenTalUmatar && <InsertBadge text="ותן טל ומטר" />}
            {inserts?.aneinu && <InsertBadge text="עננו" />}
         </div>

         <div className="mt-6 pt-6 border-t border-primary/10 flex flex-col gap-4">
             <div className="flex justify-between items-center text-2xl font-bold bg-primary/5 p-4 rounded-xl">
                 <span>תחנון (שחרית)</span>
                 <span className={tachanunShacharit?.say ? 'text-green-700' : 'text-highlight'}>
                     {tachanunShacharit?.say ? 'אומרים' : `אין אומרים (${tachanunShacharit?.reason})`}
                 </span>
             </div>
             <div className="flex justify-between items-center text-2xl font-bold bg-primary/5 p-4 rounded-xl">
                 <span>תחנון (מנחה)</span>
                 <span className={tachanunMincha?.say ? 'text-green-700' : 'text-highlight'}>
                     {tachanunMincha?.say ? 'אומרים' : `אין אומרים (${tachanunMincha?.reason})`}
                 </span>
             </div>
         </div>
      </div>
    </div>
  );
};

const InsertBadge: React.FC<{text: string}> = ({ text }) => (
    <div className="flex items-center justify-center p-4 bg-accent/10 border border-accent/20 rounded-xl">
        <span className="text-2xl font-bold text-accent">{text}</span>
    </div>
);
