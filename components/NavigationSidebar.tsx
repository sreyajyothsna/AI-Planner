
import React from 'react';
import { Screen, Category, User } from '../types';

interface Props {
  user: User | null;
  currentScreen: Screen;
  setScreen: (s: Screen) => void;
  categories: Category[];
  onLogout: () => void;
}

const NavigationSidebar: React.FC<Props> = ({ user, currentScreen, setScreen, categories, onLogout }) => {
  const selectedCats = categories.filter(c => c.isSelected);

  return (
    <div className="w-20 md:w-64 bg-slate-800 text-white flex flex-col h-screen sticky top-0 shrink-0 z-[100]">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-800 font-black text-xl shrink-0">P</div>
        <span className="font-black text-xl hidden md:block tracking-tight">PlanAI</span>
      </div>

      <div className="px-4 mt-8 flex-1 space-y-2 overflow-y-auto no-scrollbar">
        <NavButton active={currentScreen === Screen.DASHBOARD} onClick={() => setScreen(Screen.DASHBOARD)} icon="📊" label="Dashboard" />
        <NavButton active={currentScreen === Screen.CALENDAR} onClick={() => setScreen(Screen.CALENDAR)} icon="📅" label="Calendar View" />
        <NavButton active={currentScreen === Screen.SETUP} onClick={() => setScreen(Screen.SETUP)} icon="⚙️" label="Configure Goals" />
        <NavButton active={currentScreen === Screen.COACH} onClick={() => setScreen(Screen.COACH)} icon="🧠" label="Talk to Guide" />
        <NavButton active={currentScreen === Screen.SETTINGS} onClick={() => setScreen(Screen.SETTINGS)} icon="🛠️" label="Settings" />

        <div className="mt-10 mb-4 hidden md:block border-t border-slate-700 pt-8">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2 mb-4">Focus Areas</p>
          <div className="space-y-1">
            {selectedCats.map(cat => (
              <div key={cat.id} className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-700 transition-colors group cursor-pointer" onClick={() => setScreen(Screen.DASHBOARD)}>
                <span className={`w-2 h-2 rounded-full ${cat.color} group-hover:scale-125 transition-transform`} />
                <span className="text-sm font-medium text-slate-300">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900/50 mt-auto">
        <div className="hidden md:flex items-center gap-3 mb-4 p-2 rounded-xl bg-slate-800 border border-slate-700">
          <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center font-bold text-xs uppercase">
            {user?.name.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">{user?.name}</p>
            <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button 
            onClick={onLogout}
            className="w-full p-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-white/10 rounded-lg transition-colors flex items-center justify-center md:justify-start gap-2"
          >
            <span className="md:hidden">🚪</span>
            <span className="hidden md:block">Terminate Session</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: string, label: string }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all group ${
      active ? 'bg-white text-slate-800 shadow-xl scale-[1.02]' : 'hover:bg-slate-700 text-slate-400'
    }`}
  >
    <span className="text-lg">{icon}</span>
    <span className={`font-black text-xs uppercase tracking-widest hidden md:block ${active ? 'text-slate-800' : 'text-slate-400 group-hover:text-white'}`}>{label}</span>
  </button>
);

export default NavigationSidebar;
