
import React, { useState, useEffect, useMemo } from 'react';
import { Screen, Category, GoalSetup, HabitLog, AppState, User } from './types';
import { INITIAL_CATEGORIES } from './constants';
import ScreenSelection from './components/ScreenSelection';
import ScreenSetup from './components/ScreenSetup';
import ScreenDashboard from './components/ScreenDashboard';
import NavigationSidebar from './components/NavigationSidebar';
import QuoteFooter from './components/QuoteFooter';
import LoginScreen from './components/LoginScreen';
import CalendarView from './components/CalendarView';
import CoachScreen from './components/CoachScreen';
import SettingsScreen from './components/SettingsScreen';

const LOCAL_STORAGE_KEY = 'planai_v4_app_state';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      user: null,
      currentScreen: Screen.LOGIN,
      categories: INITIAL_CATEGORIES,
      goals: [],
      habitLogs: [],
      streak: 0,
    };
  });

  const [customBlock, setCustomBlock] = useState('');

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const handleLogin = (user: User) => {
    setState(prev => ({ 
      ...prev, 
      user, 
      currentScreen: prev.goals.length > 0 ? Screen.DASHBOARD : Screen.SELECTION 
    }));
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, user: null, currentScreen: Screen.LOGIN }));
  };

  const toggleCategory = (id: string) => {
    setState(prev => ({
      ...prev,
      categories: prev.categories.map(c => 
        c.id === id ? { ...c, isSelected: !c.isSelected } : c
      )
    }));
  };

  const handleFinalizeBlocks = () => {
    if (customBlock.trim()) {
      const newCat: Category = {
        id: `custom-${Date.now()}`,
        name: customBlock,
        color: 'bg-slate-600',
        icon: '📌',
        isSelected: true
      };
      setState(prev => ({
        ...prev,
        categories: [...prev.categories, newCat],
        currentScreen: Screen.SETUP
      }));
    } else {
      setState(prev => ({ ...prev, currentScreen: Screen.SETUP }));
    }
  };

  const handleSetupComplete = (goals: GoalSetup[]) => {
    setState(prev => ({
      ...prev,
      goals,
      currentScreen: Screen.DASHBOARD
    }));
  };

  const handleToggleHabit = (habitId: string, date: string) => {
    setState(prev => {
      const existing = prev.habitLogs.find(l => l.habitId === habitId && l.date === date);
      let newLogs;
      if (existing) {
        newLogs = prev.habitLogs.map(l => 
          (l.habitId === habitId && l.date === date) ? { ...l, completed: !l.completed } : l
        );
      } else {
        newLogs = [...prev.habitLogs, { habitId, date, completed: true }];
      }
      
      const today = new Date().toISOString().split('T')[0];
      const todayDone = newLogs.filter(l => l.date === today && l.completed).length;
      return { 
        ...prev, 
        habitLogs: newLogs,
        streak: todayDone > 0 ? Math.max(prev.streak, 1) : prev.streak
      };
    });
  };

  const resetAll = () => {
    if (window.confirm("CRITICAL: You are about to wipe all vision architectures and rituals. This cannot be undone. Proceed?")) {
      setState({
        user: state.user,
        currentScreen: Screen.SELECTION,
        categories: INITIAL_CATEGORIES,
        goals: [],
        habitLogs: [],
        streak: 0,
      });
    }
  };

  const allHabits = useMemo(() => state.goals.flatMap(g => g.parsedHabits), [state.goals]);

  const completionRate = useMemo(() => {
    if (state.habitLogs.length === 0) return 0;
    const completedCount = state.habitLogs.filter(l => l.completed).length;
    const last7DaysTotal = allHabits.length * 7;
    if (last7DaysTotal === 0) return 0;
    return Math.round((completedCount / last7DaysTotal) * 100);
  }, [state, allHabits]);

  const statsSummary = useMemo(() => {
    const total = state.habitLogs.length;
    const done = state.habitLogs.filter(l => l.completed).length;
    return `${done} successful rituals. ${state.streak}-day persistence streak active. Operating across ${state.categories.filter(c => c.isSelected).length} focus domains.`;
  }, [state]);

  if (state.currentScreen === Screen.LOGIN) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-row overflow-x-hidden">
      {/* Sidebar is now present on every screen after login */}
      <NavigationSidebar 
        user={state.user} 
        currentScreen={state.currentScreen} 
        setScreen={(s) => setState(prev => ({ ...prev, currentScreen: s }))} 
        categories={state.categories}
        onLogout={handleLogout}
      />

      <main className="flex-1 relative overflow-y-auto no-scrollbar pb-32">
        {state.currentScreen === Screen.SELECTION && (
          <ScreenSelection 
            categories={state.categories} 
            toggleCategory={toggleCategory}
            onFinalize={handleFinalizeBlocks}
            customBlock={customBlock}
            setCustomBlock={setCustomBlock}
          />
        )}

        {state.currentScreen === Screen.SETUP && (
          <ScreenSetup 
            selectedCategories={state.categories.filter(c => c.isSelected)}
            onComplete={handleSetupComplete}
          />
        )}

        {state.currentScreen === Screen.DASHBOARD && (
          <ScreenDashboard 
            categories={state.categories}
            goals={state.goals}
            habitLogs={state.habitLogs}
            onToggleHabit={handleToggleHabit}
          />
        )}

        {state.currentScreen === Screen.CALENDAR && (
          <CalendarView habitLogs={state.habitLogs} allHabits={allHabits} />
        )}

        {state.currentScreen === Screen.COACH && (
          <CoachScreen statsSummary={statsSummary} />
        )}

        {state.currentScreen === Screen.SETTINGS && (
          <SettingsScreen 
            categories={state.categories} 
            goals={state.goals} 
            onReset={resetAll} 
            setScreen={(s) => setState(prev => ({ ...prev, currentScreen: s }))}
          />
        )}

        {/* QuoteFooter persists after login */}
        <QuoteFooter 
          completionRate={completionRate} 
          streak={state.streak} 
          onOpenSidebar={() => setState(prev => ({ ...prev, currentScreen: Screen.COACH }))} 
        />
      </main>
    </div>
  );
};

export default App;
