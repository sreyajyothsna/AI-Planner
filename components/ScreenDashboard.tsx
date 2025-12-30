
import React, { useMemo } from 'react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid 
} from 'recharts';
import { Category, GoalSetup, HabitLog } from '../types';

interface Props {
  categories: Category[];
  goals: GoalSetup[];
  habitLogs: HabitLog[];
  onToggleHabit: (habitId: string, date: string) => void;
}

const ScreenDashboard: React.FC<Props> = ({ categories, goals, habitLogs, onToggleHabit }) => {
  const dates = useMemo(() => {
    const arr = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      arr.push(d.toISOString().split('T')[0]);
    }
    return arr;
  }, []);

  const allHabits = useMemo(() => goals.flatMap(g => g.parsedHabits), [goals]);

  // Focus Area Level Progress
  const focusAreaData = useMemo(() => {
    return categories.filter(c => c.isSelected).map(cat => {
      const catHabits = allHabits.filter(h => h.categoryId === cat.id);
      const possible = catHabits.length * dates.length;
      const completed = habitLogs.filter(l => 
        catHabits.some(h => h.id === l.habitId) && l.completed
      ).length;
      const percent = possible > 0 ? Math.round((completed / possible) * 100) : 0;
      
      // Daily status for today
      const today = dates[6];
      const todayHabits = catHabits.length;
      const todayDone = habitLogs.filter(l => 
        l.date === today && l.completed && catHabits.some(h => h.id === l.habitId)
      ).length;
      const todayStatus = todayHabits > 0 && todayDone === todayHabits ? 'green' : todayDone > 0 ? 'yellow' : 'slate';

      return { ...cat, percent, todayStatus, todayDone, todayTotal: todayHabits };
    });
  }, [categories, allHabits, dates, habitLogs]);

  const barData = useMemo(() => {
    return dates.map(date => {
      const logsForDate = habitLogs.filter(l => l.date === date && l.completed);
      return {
        date: date.split('-').slice(1).join('/'),
        count: logsForDate.length
      };
    });
  }, [dates, habitLogs]);

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Top Stats - Focus Areas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {focusAreaData.map((data) => (
          <div key={data.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <span className={`p-2 rounded-lg text-lg ${data.color} text-white`}>{data.icon}</span>
                <span className="font-bold text-slate-700">{data.name}</span>
              </div>
              <div className={`w-3 h-3 rounded-full ${
                data.todayStatus === 'green' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 
                data.todayStatus === 'yellow' ? 'bg-amber-400' : 'bg-slate-200'
              }`} />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                <span>Weekly Growth</span>
                <span>{data.percent}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${data.color}`}
                  style={{ width: `${data.percent}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 text-right">
                Today: {data.todayDone}/{data.todayTotal} goals
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Habit Logger Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 overflow-x-auto">
          <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
            Daily Checklist
          </h3>
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="text-left border-b border-slate-50">
                <th className="pb-4 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Ritual</th>
                {dates.map((date, idx) => (
                  <th key={date} className="pb-4 text-center font-bold text-slate-400 text-[10px] uppercase tracking-widest">
                    {idx === 6 ? 'Today' : date.split('-')[2]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {allHabits.map((habit) => {
                const category = categories.find(c => c.id === habit.categoryId);
                return (
                  <tr key={habit.id}>
                    <td className="py-4 pr-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700 text-sm leading-tight">{habit.name}</span>
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-tighter">{category?.name}</span>
                      </div>
                    </td>
                    {dates.map((date) => {
                      const isCompleted = habitLogs.some(l => l.habitId === habit.id && l.date === date && l.completed);
                      return (
                        <td key={date} className="text-center py-4 px-1">
                          <button
                            onClick={() => onToggleHabit(habit.id, date)}
                            className={`w-8 h-8 md:w-10 md:h-10 rounded-xl transition-all transform active:scale-90 border-2 flex items-center justify-center ${
                              isCompleted 
                                ? `${category?.color || 'bg-slate-800'} border-transparent text-white shadow-md` 
                                : 'border-slate-100 hover:border-slate-300 bg-slate-50'
                            }`}
                          >
                            {isCompleted && (
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Side Progress Activity */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 h-fit">
          <h3 className="text-xl font-bold mb-6 text-slate-800">Global Activity</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" fill="#334155" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-sm font-medium text-slate-600">Pro Tip:</p>
            <p className="text-xs text-slate-400 mt-1 italic">
              "Focus area consistency is the bridge between your goals and reality."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScreenDashboard;
