
import React, { useState } from 'react';
import { getCoachResponse } from '../services/geminiService';

interface Props {
  statsSummary: string;
}

const CoachScreen: React.FC<Props> = ({ statsSummary }) => {
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!chatInput.trim()) return;
    const msg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: msg }]);
    
    setIsLoading(true);
    const response = await getCoachResponse([], msg, statsSummary);
    setChatHistory(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="p-4 md:p-8 flex flex-col h-[calc(100vh-120px)] animate-fadeIn">
      <div className="max-w-4xl w-full mx-auto flex flex-col h-full bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 bg-slate-50 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <span className="text-2xl">🧠</span> AI Life Guide
          </h3>
          <p className="text-xs text-slate-500 font-medium">Ready to discuss your strategy, motivation, or blockers.</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {chatHistory.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-50">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-3xl">👋</div>
              <div>
                <p className="font-bold text-slate-700">"How is your journey going?"</p>
                <p className="text-sm text-slate-500">Ask me for a routine critique or a motivation boost.</p>
              </div>
            </div>
          )}
          {chatHistory.map((chat, i) => (
            <div key={i} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                chat.role === 'user' ? 'bg-slate-800 text-white rounded-tr-none shadow-md' : 'bg-slate-100 text-slate-700 rounded-tl-none border border-slate-200'
              }`}>
                {chat.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none animate-pulse text-slate-400 text-xs border border-slate-100 flex gap-2 items-center">
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                Analyzing your performance context...
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Tell me what's on your mind..." 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full pl-6 pr-16 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-slate-100 transition-all text-sm font-medium"
            />
            <button 
              onClick={handleSend}
              className="absolute right-3 top-3 p-2 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-all transform active:scale-95 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachScreen;
