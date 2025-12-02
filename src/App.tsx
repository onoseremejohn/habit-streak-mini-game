import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import HabitSelector from "./components/HabitSelector";
import CheckInCard from "./components/CheckInCard";
import MicroRewards from "./components/MicroRewards";
import ProgressBar from "./components/ProgressBar";
import Avatar from "./components/Avatar";
import HistoryModal from "./components/HistoryModal";

import { loadState, saveState } from "./utils/storage";
import {
  getTodayString,
  getYesterdayString,
  isYesterday,
} from "./utils/dateUtils";
import type { HabitState, Habit } from "./types";
import { setMockToday, clearMockToday } from "./utils/dateUtils";

const DEFAULT_HABITS: Habit[] = [
  { id: "drink-water", name: "Drink Water", emoji: "💧", pointsPerCheckin: 10 },
  { id: "read-10", name: "Read 10 min", emoji: "📚", pointsPerCheckin: 10 },
  { id: "stretch", name: "Stretch", emoji: "🤸", pointsPerCheckin: 10 },
];
declare global {
  interface Window {
    setMockToday?: (dateString: string) => void;
    clearMockToday?: () => void;
  }
}
window.setMockToday = setMockToday;
window.clearMockToday = clearMockToday;

const App: React.FC = () => {
  const [habitState, setHabitState] = useState<HabitState>(() => {
    const saved = loadState();
    if (saved) {
      let currentStreak = saved.currentStreak;
      if (
        saved.lastCompletedDate &&
        saved.lastCompletedDate < getYesterdayString()
      ) {
        currentStreak = 0;
      }
      return { ...saved, currentStreak };
    }
    return {
      selectedHabitId: null,
      totalPoints: 0,
      currentStreak: 0,
      lastCompletedDate: null,
      habits: DEFAULT_HABITS,
      history: [],
    };
  });

  const [confettiTrigger, setConfettiTrigger] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Save to localStorage whenever habitState changes
  useEffect(() => {
    saveState(habitState);
  }, [habitState]);

  const handleHabitSelect = (habitId: string) => {
    setHabitState((prev) => ({ ...prev, selectedHabitId: habitId }));
  };

  const handleCheckIn = () => {
    const today = getTodayString();
    const habit = habitState.habits.find(
      (h) => h.id === habitState.selectedHabitId
    );
    if (!habit) return;

    const lastDate = habitState.lastCompletedDate;

    let newStreak = 1;
    if (lastDate) {
      if (isYesterday(lastDate)) {
        newStreak = habitState.currentStreak + 1;
      } else if (lastDate === today) {
        // Already checked in today
        return;
      } else {
        newStreak = 1; // missed day, reset streak
      }
    }

    const newTotalPoints = habitState.totalPoints + habit.pointsPerCheckin;
    const newHistory = [
      ...habitState.history,
      { date: today, habitId: habit.id, points: habit.pointsPerCheckin },
    ];

    setHabitState({
      ...habitState,
      currentStreak: newStreak,
      totalPoints: newTotalPoints,
      lastCompletedDate: today,
      history: newHistory,
    });

    // Trigger confetti
    setConfettiTrigger(true);
    setTimeout(() => setConfettiTrigger(false), 1000); // reset trigger
  };

  const currentHabit = habitState.habits.find(
    (h) => h.id === habitState.selectedHabitId
  );

  return (
    <main className="min-h-screen bg-linear-to-br from-pink-500 via-red-400 to-pink-600 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 flex flex-col items-center space-y-5">
        {/* Header */}
        <Header
          totalPoints={habitState.totalPoints}
          currentStreak={habitState.currentStreak}
          currentHabit={currentHabit}
        />

        {/* Habit Selector */}
        <HabitSelector
          habits={habitState.habits}
          selectedHabitId={habitState.selectedHabitId}
          onSelectHabit={handleHabitSelect}
        />

        {/* Avatar */}
        <Avatar
          currentStreak={habitState.currentStreak}
          lastCheckInToday={habitState.lastCompletedDate === getTodayString()}
          streakBroken={
            !!habitState.lastCompletedDate &&
            habitState.lastCompletedDate < getYesterdayString()
          }
        />

        {/* Progress Bar */}
        <ProgressBar
          currentPoints={habitState.totalPoints}
          pointsPerLevel={50}
        />

        {/* Check-in Card */}
        <CheckInCard
          currentHabit={currentHabit}
          lastCompletedDate={habitState.lastCompletedDate}
          currentStreak={habitState.currentStreak}
          onCheckIn={handleCheckIn}
        />

        <button
          onClick={() => setShowHistory(true)}
          className="mt-4 w-full py-2 rounded-full bg-purple-400 hover:bg-purple-500 text-white font-bold shadow-md transition"
        >
          View History 📜
        </button>
        {showHistory && (
          <HistoryModal
            habitState={habitState}
            onClose={() => setShowHistory(false)}
          />
        )}

        {/* Confetti */}
        <MicroRewards trigger={confettiTrigger} />
      </div>
    </main>
  );
};

export default App;
