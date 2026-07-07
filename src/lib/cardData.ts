import { CardTheme, Difficulty, DifficultyConfig } from '@/types/game';

export const CARD_THEMES: Record<CardTheme, string[]> = {
  animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'],
  space:   ['🚀', '🌙', '⭐', '🌍', '🪐', '☄️', '🛸', '🌟', '💫', '⚡', '🌈', '🔭'],
  food:    ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🥝', '🍕', '🍔', '🌮', '🍩', '🍦'],
};

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  easy:   { label: 'Easy',   pairs: 6,  cols: 3, description: '6 pairs · 3×4 grid',  color: 'from-emerald-500 to-teal-500' },
  medium: { label: 'Medium', pairs: 8,  cols: 4, description: '8 pairs · 4×4 grid',  color: 'from-violet-500 to-purple-500' },
  hard:   { label: 'Hard',   pairs: 12, cols: 4, description: '12 pairs · 4×6 grid', color: 'from-rose-500 to-pink-500' },
};

export const THEME_LABELS: Record<CardTheme, { label: string; icon: string }> = {
  animals: { label: 'Animals', icon: '🐾' },
  space:   { label: 'Space',   icon: '🚀' },
  food:    { label: 'Food',    icon: '🍕' },
};
