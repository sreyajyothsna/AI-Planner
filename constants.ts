
import { Category } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'health', name: 'Health', color: 'bg-green-500', icon: '🥗', isSelected: false },
  { id: 'career', name: 'Career', color: 'bg-yellow-500', icon: '💼', isSelected: false },
  { id: 'relationships', name: 'Relationships', color: 'bg-blue-500', icon: '❤️', isSelected: false },
  { id: 'spirituality', name: 'Spirituality', color: 'bg-purple-500', icon: '🧘', isSelected: false },
  { id: 'personality', name: 'Personality', color: 'bg-orange-500', icon: '🎭', isSelected: false },
];

export const VIVEKANANDA_QUOTES = [
  "Arise, awake, and stop not till the goal is reached.",
  "Take up one idea. Make that one idea your life; dream of it; think of it; live on that idea.",
  "You cannot believe in God until you believe in yourself.",
  "All power is within you; you can do anything and everything.",
  "Strength is life, weakness is death.",
  "Be not afraid of anything. You will do marvelous work. It is fearlessness that brings Heaven even in a moment.",
  "The world is the great gymnasium where we come to make ourselves strong."
];

export const TIMELINE_OPTIONS = [
  { label: '1 Month', value: '1mo' },
  { label: '3 Months', value: '3mo' },
  { label: '6 Months', value: '6mo' },
  { label: '12 Months', value: '12mo' },
];
