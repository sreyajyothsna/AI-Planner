
import React, { useMemo } from 'react';
import { VIVEKANANDA_QUOTES } from '../constants';

interface Props {
  completionRate: number;
  streak: number;
  onOpenSidebar: () => void;
}

const QuoteFooter: React.FC<Props> = ({ completionRate, streak, onOpenSidebar }) => {
  const quote = useMemo(() => {
    const day = new Date().getDate();
    return VIVEKANANDA_QUOTES[day % VIVEKANANDA_QUOTES.length];
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-100 p-4 shadow-2xl z-40">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold shrink-0">
            {completionRate}%
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Motivational Push</p>
            <p className="text-slate-700 italic text-sm line-clamp-1">"{quote}"</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Streak</p>
            <p className="text-xl font-black text-orange-500">🔥 {streak} Days</p>
          </div>
          
          <button 
            onClick={onOpenSidebar}
            className="p-3 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-all"
          >
            <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuoteFooter;
