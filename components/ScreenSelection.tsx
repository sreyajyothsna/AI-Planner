
import React from 'react';
import { Category } from '../types';

interface Props {
  categories: Category[];
  toggleCategory: (id: string) => void;
  onFinalize: () => void;
  customBlock: string;
  setCustomBlock: (val: string) => void;
}

const ScreenSelection: React.FC<Props> = ({ 
  categories, 
  toggleCategory, 
  onFinalize,
  customBlock,
  setCustomBlock
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-2 text-slate-800">PlanAI - AI Life Planner</h1>
      <p className="text-slate-500 mb-10 text-center">Select the pillars of your life you want to focus on this week.</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => toggleCategory(cat.id)}
            className={`relative p-8 rounded-2xl transition-all transform hover:scale-105 flex flex-col items-center justify-center text-white font-bold text-xl shadow-lg border-4 ${
              cat.isSelected ? 'border-white ring-4 ring-offset-2 ring-slate-400' : 'border-transparent opacity-80 hover:opacity-100'
            } ${cat.color}`}
          >
            <span className="text-4xl mb-2">{cat.icon}</span>
            {cat.name}
            {cat.isSelected && (
              <div className="absolute top-2 right-2 bg-white rounded-full p-1">
                <svg className="w-4 h-4 text-slate-800" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        ))}
        
        {/* Custom Block */}
        <div className={`p-8 rounded-2xl flex flex-col items-center justify-center bg-slate-200 border-4 border-dashed border-slate-400 opacity-80 shadow-md`}>
           <input 
              type="text" 
              placeholder="+ Add Custom"
              value={customBlock}
              onChange={(e) => setCustomBlock(e.target.value)}
              className="bg-transparent border-b border-slate-400 focus:outline-none text-center w-full font-semibold text-slate-600 placeholder:text-slate-400"
           />
        </div>
      </div>

      <button
        onClick={onFinalize}
        disabled={categories.filter(c => c.isSelected).length === 0}
        className="mt-12 px-10 py-4 bg-slate-800 text-white font-bold rounded-full shadow-xl hover:bg-slate-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
      >
        Finalize Blocks & Continue
      </button>
    </div>
  );
};

export default ScreenSelection;
