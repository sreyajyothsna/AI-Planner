
import React from 'react';
import { Category, GoalSetup, Screen } from '../types';

interface Props {
  categories: Category[];
  goals: GoalSetup[];
  onReset: () => void;
  setScreen: (s: Screen) => void;
}

const SettingsScreen: React.FC<Props> = ({ categories, goals, onReset, setScreen }) => {
  const selectedCats = categories.filter(c => c.isSelected);

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fadeIn pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">System Architecture</h2>
          <p className="text-slate-500 mt-2 font-medium">Full transparency of your focus domains and rituals.</p>
        </div>
        <div className="flex gap-4">
           <button 
            onClick={() => setScreen(Screen.DASHBOARD)}
            className="px-6 py-3 bg-white border border-slate-200 text-slate-800 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-50 transition-all shadow-sm flex items-center gap-2"
          >
            🏠 Back to Home
          </button>
          <button 
            onClick={onReset}
            className="px-6 py-3 bg-rose-50 text-rose-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-rose-600 hover:text-white transition-all shadow-sm"
          >
            Reset All Progress
          </button>
        </div>
      </div>

      <div className="space-y-12">
        {/* Domain Overview */}
        <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Active Domains</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {selectedCats.map(cat => (
              <div key={cat.id} className="bg-slate-50 border border-slate-100 p-4 rounded-3xl flex flex-col items-center gap-2 group hover:bg-white transition-all cursor-default">
                <span className={`w-10 h-10 rounded-2xl ${cat.color} text-white flex items-center justify-center text-xl shadow-md`}>{cat.icon}</span>
                <span className="font-bold text-xs text-slate-700">{cat.name}</span>
              </div>
            ))}
            <button 
              onClick={() => setScreen(Screen.SELECTION)}
              className="p-4 rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 font-bold text-xs hover:bg-white hover:border-slate-300 transition-all flex flex-col items-center justify-center gap-2"
            >
              <span className="text-xl">+</span>
              Add Domain
            </button>
          </div>
        </section>

        {/* Vision & Ritual Stack */}
        <section className="space-y-6">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Vision & Ritual Stack</h3>
          {goals.length === 0 ? (
             <div className="bg-slate-50 p-16 rounded-[2.5rem] text-center border-2 border-dashed border-slate-100">
                <p className="text-slate-400 font-bold italic">The stack is empty. Start by architecting a vision.</p>
                <button 
                  onClick={() => setScreen(Screen.SETUP)}
                  className="mt-6 px-8 py-3 bg-slate-800 text-white rounded-2xl font-black text-xs uppercase tracking-widest"
                >
                  Create Vision
                </button>
             </div>
          ) : (
            <div className="space-y-6">
              {goals.map(goal => {
                const cat = categories.find(c => c.id === goal.categoryId);
                return (
                  <div key={goal.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 hover:shadow-md transition-all">
                    <div className="flex flex-col md:flex-row justify-between gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`px-2 py-1 rounded-md text-[8px] font-black text-white uppercase ${cat?.color}`}>{cat?.name}</span>
                          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{goal.timeline} Horizon</span>
                        </div>
                        <h4 className="text-2xl font-black text-slate-800 mb-6">{goal.goal}</h4>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {goal.parsedHabits.map(h => (
                            <div key={h.id} className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col">
                              <span className="text-xs font-black text-slate-700">{h.name}</span>
                              <span className="text-[9px] font-bold text-emerald-600 uppercase mt-1">{h.frequency}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-start md:items-center">
                        <button 
                          onClick={() => setScreen(Screen.SETUP)}
                          className="px-6 py-4 bg-slate-800 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-700 transition-all shadow-xl active:scale-95"
                        >
                          Modify Logic
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <div className="mt-20 border-t border-slate-100 pt-10 flex flex-col items-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-4">Version 3.0 Logic Engine</p>
        <button 
          onClick={() => setScreen(Screen.DASHBOARD)}
          className="group flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-800 transition-all"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" /></svg>
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default SettingsScreen;
