
import React, { useMemo } from 'react';
import { HabitLog, Habit } from '../types';

interface Props {
  habitLogs: HabitLog[];
  allHabits: Habit[];
}

const CalendarView: React.FC<Props> = ({ habitLogs, allHabits }) => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const logsForDay = habitLogs.filter(l => l.date === dateStr && l.completed);
      const possibleCount = allHabits.length;
      const completedCount = logsForDay.length;
      
      let status: 'red' | 'yellow' | 'green' | 'none' = 'none';
      if (possibleCount > 0) {
        const ratio = completedCount / possibleCount;
        if (ratio === 1) status = 'green';
        else if (ratio >= 0.5) status = 'yellow';
        else if (ratio > 0) status = 'red';
      }

      days.push({ day: d, status, date: dateStr });
    }
    return days;
  }, [habitLogs, allHabits, year, month, daysInMonth, firstDayOfMonth]);

  const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(today);

  return (
    <div className="p-4 md:p-8 animate-fadeIn">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-black text-slate-800">{monthName} {year}</h3>
            <p className="text-slate-400 text-sm font-medium">Monthly Consistency Map</p>
          </div>
          <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> 100%</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" /> 50%+</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> &lt;50%</div>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-4 text-center">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="text-[10px] font-black text-slate-300 uppercase tracking-widest pb-4">{d}</div>
          ))}
          {calendarDays.map((d, i) => (
            <div key={i} className="aspect-square flex flex-col items-center justify-center relative">
              {d && (
                <>
                  <span className="text-xs font-bold text-slate-500 z-10">{d.day}</span>
                  <div className={`absolute inset-0 rounded-2xl transition-all ${
                    d.status === 'green' ? 'bg-emerald-50 border-2 border-emerald-100' :
                    d.status === 'yellow' ? 'bg-amber-50 border-2 border-amber-100' :
                    d.status === 'red' ? 'bg-rose-50 border-2 border-rose-100' :
                    'bg-slate-50'
                  }`} />
                  {d.status !== 'none' && (
                    <div className={`w-2 h-2 rounded-full absolute bottom-2 ${
                      d.status === 'green' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' :
                      d.status === 'yellow' ? 'bg-amber-400' :
                      'bg-rose-500'
                    }`} />
                  )}
                </>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <h4 className="font-bold text-slate-700 mb-2">Insight</h4>
          <p className="text-sm text-slate-500 leading-relaxed">
            Your calendar is the scoreboard of your discipline. Aim for green dots to signal peak performance alignment. 
            Yellow indicates progress, while red suggests a need for re-evaluation of your daily friction points.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
