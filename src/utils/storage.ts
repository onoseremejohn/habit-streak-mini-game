import type { HabitState } from "../types";

const STORAGE_KEY = "habit-game:v1";

export const loadState = (): HabitState | null => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data) as HabitState;
  } catch {
    return null;
  }
};

export const saveState = (state: HabitState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};
