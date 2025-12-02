export interface Habit {
  id: string;
  name: string;
  emoji: string;
  pointsPerCheckin: number;
}

export interface HabitHistoryEntry {
  date: string; // YYYY-MM-DD
  habitId: string;
  points: number;
}

export interface HabitState {
  selectedHabitId: string | null;
  totalPoints: number;
  currentStreak: number;
  lastCompletedDate: string | null;
  habits: Habit[];
  history: HabitHistoryEntry[];
}
