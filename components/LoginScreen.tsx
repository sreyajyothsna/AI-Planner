
import React, { useState } from 'react';
import { User } from '../types';
import { generateWelcomeEmail } from '../services/geminiService';

interface Props {
  onLogin: (user: User) => void;
}

const LoginScreen: React.FC<Props> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    
    setLoading(true);
    // Simulate account creation and welcome email
    const emailContent = await generateWelcomeEmail(name, email);
    setWelcomeMessage(emailContent);
    
    setTimeout(() => {
      onLogin({ name, email, password });
      setLoading(false);
    }, 3000);
  };

  if (welcomeMessage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 border border-slate-100 animate-fadeIn">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Account Created!</h2>
            <p className="text-slate-500 text-sm mt-1">We just sent you a welcome message.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2 tracking-widest">Email Preview</p>
            <div className="text-sm text-slate-600 italic whitespace-pre-wrap leading-relaxed">
              {welcomeMessage}
            </div>
          </div>
          <p className="text-center text-xs text-slate-400 mt-6 animate-pulse">Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-4xl">🚀</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800">PlanAI</h1>
          <p className="text-slate-500 mt-2">Elevate your habits with AI precision</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">Full Name</label>
            <input 
              type="text" required value={name} onChange={e => setName(e.target.value)}
              className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-slate-200 transition-all text-sm"
              placeholder="Full Name"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">Email Address</label>
            <input 
              type="email" required value={email} onChange={e => setEmail(e.target.value)}
              className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-slate-200 transition-all text-sm"
              placeholder="name@email.com"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">Password</label>
              <input 
                type="password" required value={password} onChange={e => setPassword(e.target.value)}
                className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-slate-200 transition-all text-sm"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">Confirm</label>
              <input 
                type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-slate-200 transition-all text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>
          <button 
            type="submit" disabled={loading}
            className="w-full py-4 bg-slate-800 text-white font-bold rounded-xl shadow-lg hover:bg-slate-700 transition-all transform active:scale-95 disabled:bg-slate-400 flex items-center justify-center"
          >
            {loading ? <span className="animate-spin mr-2">⏳</span> : null}
            Create Account & Get Started
          </button>
        </form>
        
        <p className="text-center text-[10px] text-slate-400 mt-8 uppercase tracking-widest leading-loose">
          By signing up, you agree to our AI Ethos & Privacy Guidelines
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
