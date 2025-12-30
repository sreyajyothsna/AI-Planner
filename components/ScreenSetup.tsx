
import React, { useState } from 'react';
import { Category, GoalSetup, Habit } from '../types';
import { TIMELINE_OPTIONS } from '../constants';
import { parseHabitsFromGoal } from '../services/geminiService';

interface Props {
  selectedCategories: Category[];
  onComplete: (goals: GoalSetup[]) => void;
}

const ScreenSetup: React.FC<Props> = ({ selectedCategories, onComplete }) => {
  const [goals, setGoals] = useState<GoalSetup[]>(
    selectedCategories.map(cat => ({
      id: `goal-${cat.id}-${Date.now()}`,
      categoryId: cat.id,
      goal: '',
      timeline: '1mo',
      rawHabits: '',
      mode: 'ai',
      parsedHabits: []
    }))
  );
  
  const [manualInputs, setManualInputs] = useState<Record<string, { name: string, desc: string, freq: string }>>({});
  const [loading, setLoading] = useState<string | null>(null);

  const addGoalToCategory = (catId: string) => {
    const newGoal: GoalSetup = {
      id: `goal-${catId}-${Date.now()}`,
      categoryId: catId,
      goal: '',
      timeline: '1mo',
      rawHabits: '',
      mode: 'ai',
      parsedHabits: []
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const updateGoalField = (goalId: string, field: keyof GoalSetup, value: any) => {
    setGoals(prev => prev.map(g => g.id === goalId ? { ...g, [field]: value } : g));
  };

  const handleParse = async (goalId: string) => {
    const targetGoal = goals.find(g => g.id === goalId);
    if (!targetGoal?.goal) return;

    setLoading(goalId);
    const habits = await parseHabitsFromGoal(targetGoal.categoryId, targetGoal.goal, targetGoal.timeline, targetGoal.rawHabits);
    const habitsWithGoalId = habits.map(h => ({ ...h, goalId, frequency: 'Daily' })) as Habit[];
    updateGoalField(goalId, 'parsedHabits', habitsWithGoalId);
    setLoading(null);
  };

  const removeHabit = (goalId: string, habitId: string) => {
    setGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        return { ...g, parsedHabits: g.parsedHabits.filter(h => h.id !== habitId) };
      }
      return g;
    }));
  };

  const addManualHabit = (goalId: string) => {
    const input = manualInputs[goalId];
    if (!input || !input.name.trim()) return;

    const g = goals.find(g => g.id === goalId)!;
    const newHabit: Habit = {
      id: `manual-${Date.now()}`,
      name: input.name,
      description: input.desc || "User-defined daily ritual",
      frequency: input.freq || "Daily",
      categoryId: g.categoryId,
      goalId: g.id
    };
    
    setGoals(prev => prev.map(pg => pg.id === goalId ? { ...pg, parsedHabits: [...pg.parsedHabits, newHabit] } : pg));
    setManualInputs(prev => ({ ...prev, [goalId]: { name: '', desc: '', freq: 'Daily' } }));
  };

  const updateManualInput = (goalId: string, field: string, value: string) => {
    setManualInputs(prev => ({
      ...prev,
      [goalId]: { ...(prev[goalId] || { name: '', desc: '', freq: 'Daily' }), [field]: value }
    }));
  };

  const isComplete = selectedCategories.every(cat => 
    goals.some(g => g.categoryId === cat.id && g.parsedHabits.length > 0)
  );

  return (
    <div className="p-8 max-w-5xl mx-auto pb-40 animate-fadeIn">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">Design Your Rituals</h2>
        <p className="text-slate-500 mt-2 font-medium">Mode A: Manual precision. Mode B: AI assistance.</p>
      </div>

      <div className="space-y-16">
        {selectedCategories.map((cat) => {
          const categoryGoals = goals.filter(g => g.categoryId === cat.id);
          return (
            <div key={cat.id} className="relative">
              <div className="flex items-center gap-4 mb-6">
                <span className={`p-4 rounded-2xl text-2xl shadow-lg ${cat.color} text-white`}>{cat.icon}</span>
                <div>
                  <h3 className="text-2xl font-black text-slate-700 leading-tight">{cat.name}</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{categoryGoals.length} Vision(s)</p>
                </div>
              </div>

              <div className="space-y-8">
                {categoryGoals.map((g, idx) => (
                  <div key={g.id} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all">
                    <div className={`absolute left-0 top-0 bottom-0 w-2 ${cat.color}`} />
                    
                    <div className="flex justify-between items-center mb-8">
                      <div className="flex gap-4">
                        <button 
                          onClick={() => updateGoalField(g.id, 'mode', 'ai')}
                          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${g.mode === 'ai' ? 'bg-slate-800 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}
                        >
                          ✨ AI Mode
                        </button>
                        <button 
                          onClick={() => updateGoalField(g.id, 'mode', 'manual')}
                          className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${g.mode === 'manual' ? 'bg-slate-800 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}
                        >
                          ✍️ Manual Mode
                        </button>
                      </div>
                      {categoryGoals.length > 1 && (
                        <button 
                          onClick={() => setGoals(prev => prev.filter(pg => pg.id !== g.id))}
                          className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
                        </button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-6">
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Primary Goal</label>
                          <input
                            type="text" placeholder="e.g. Master French"
                            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-slate-200 transition-all text-slate-700 font-bold"
                            value={g.goal}
                            onChange={(e) => updateGoalField(g.id, 'goal', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Timeline</label>
                          <select
                            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-slate-200 transition-all text-slate-600 font-bold appearance-none"
                            value={g.timeline}
                            onChange={(e) => updateGoalField(g.id, 'timeline', e.target.value)}
                          >
                            {TIMELINE_OPTIONS.map(opt => (
                              <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {g.mode === 'ai' ? (
                        <div className="space-y-4">
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">AI Guidance Context</label>
                          <textarea
                            placeholder="Add specifics to guide the AI..."
                            rows={4}
                            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-slate-200 transition-all resize-none text-sm font-medium"
                            value={g.rawHabits}
                            onChange={(e) => updateGoalField(g.id, 'rawHabits', e.target.value)}
                          />
                          <button
                            onClick={() => handleParse(g.id)}
                            disabled={!g.goal || loading === g.id}
                            className="w-full py-4 bg-slate-800 text-white font-bold rounded-2xl shadow-xl hover:bg-slate-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-200"
                          >
                            {loading === g.id ? '✨ Architecting...' : '✨ Generate Habits'}
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4 p-6 bg-slate-50 rounded-3xl border border-slate-200">
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Add Manual Ritual</label>
                          <div className="space-y-3">
                            <input 
                              type="text" placeholder="Habit name (e.g. Read 20 pages)"
                              className="w-full p-3 rounded-xl bg-white border border-slate-200 text-sm font-bold"
                              value={manualInputs[g.id]?.name || ''}
                              onChange={(e) => updateManualInput(g.id, 'name', e.target.value)}
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <input 
                                type="text" placeholder="Frequency (Daily)"
                                className="p-3 rounded-xl bg-white border border-slate-200 text-xs font-medium"
                                value={manualInputs[g.id]?.freq || 'Daily'}
                                onChange={(e) => updateManualInput(g.id, 'freq', e.target.value)}
                              />
                              <button 
                                onClick={() => addManualHabit(g.id)}
                                className="bg-slate-800 text-white font-bold rounded-xl text-xs hover:bg-slate-700 transition-all"
                              >
                                Add +
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {g.parsedHabits.length > 0 && (
                      <div className="mt-10 animate-fadeIn">
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Rituals</h4>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {g.parsedHabits.map((habit) => (
                            <div key={habit.id} className="p-5 rounded-2xl bg-white border border-slate-200 flex justify-between items-start group/item hover:border-slate-300 transition-all shadow-sm">
                              <div>
                                <p className="font-black text-slate-700 text-sm leading-tight">{habit.name}</p>
                                <div className="flex gap-2 mt-1">
                                  <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter">{habit.frequency}</span>
                                  <span className="text-[10px] text-slate-300 font-bold">•</span>
                                  <span className="text-[10px] text-slate-400 font-bold tracking-tighter truncate max-w-[100px]">{habit.description}</span>
                                </div>
                              </div>
                              <button 
                                onClick={() => removeHabit(g.id, habit.id)}
                                className="text-slate-200 hover:text-rose-500 transition-all p-1"
                              >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => addGoalToCategory(cat.id)}
                className="mt-6 flex items-center gap-3 text-slate-400 hover:text-slate-800 font-black text-xs uppercase tracking-widest transition-all px-6 py-3 rounded-2xl hover:bg-white shadow-sm border border-transparent hover:border-slate-100"
              >
                <div className={`w-8 h-8 rounded-full ${cat.color} text-white flex items-center justify-center shadow-lg`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" /></svg>
                </div>
                Add Vision to {cat.name}
              </button>
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-8 bg-white/90 backdrop-blur-xl border-t border-slate-100 flex justify-center z-50">
        <button
          onClick={() => onComplete(goals)}
          disabled={!isComplete}
          className="px-20 py-5 bg-slate-800 text-white font-black rounded-full shadow-2xl hover:bg-slate-700 disabled:bg-slate-200 transition-all transform active:scale-95 text-lg"
        >
          Initialize Plan
        </button>
      </div>
    </div>
  );
};

export default ScreenSetup;
