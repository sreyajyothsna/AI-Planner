
export enum Screen {
  LOGIN = 'login',
  SELECTION = 'selection',
  SETUP = 'setup',
  DASHBOARD = 'dashboard',
  CALENDAR = 'calendar',
  COACH = 'coach',
  SETTINGS = 'settings'
}

export interface User {
  name: string;
  email: string;
  password?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  isSelected: boolean;
}

export interface Habit {
  id: string;
  name: string;
  description: string;
  frequency: string; // e.g., "Daily", "Weekly", "3x Week"
  categoryId: string;
  goalId: string;
}

export interface GoalSetup {
  id: string;
  categoryId: string;
  goal: string;
  timeline: string;
  rawHabits: string;
  mode: 'manual' | 'ai';
  parsedHabits: Habit[];
}

export interface HabitLog {
  habitId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
}

export interface AppState {
  user: User | null;
  currentScreen: Screen;
  categories: Category[];
  goals: GoalSetup[];
  habitLogs: HabitLog[];
  streak: number;
}
