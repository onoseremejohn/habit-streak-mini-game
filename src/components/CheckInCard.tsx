import React, { useState, useEffect, useRef } from "react";
import type { Habit } from "../types";
import { getTodayString } from "../utils/dateUtils";

interface CheckInCardProps {
  currentHabit: Habit | undefined;
  lastCompletedDate: string | null;
  currentStreak: number;
  onCheckIn: () => void;
}

const CheckInCard: React.FC<CheckInCardProps> = ({
  currentHabit,
  lastCompletedDate,
  currentStreak,
  onCheckIn,
}) => {
  const [checkedToday, setCheckedToday] = useState(
    lastCompletedDate === getTodayString()
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Preload audio on mount
  useEffect(() => {
    const audio = new Audio("/sounds/drop-coin.mp3");
    audio.preload = "auto";
    audioRef.current = audio;
  }, []);

  const handleClick = () => {
    if (!currentHabit || checkedToday) return;

    if (soundEnabled && audioRef.current) {
      audioRef.current.currentTime = 0; // rewind
      audioRef.current.play().catch(console.warn);
    }

    onCheckIn();
    setCheckedToday(true);
  };

  const toggleSound = () => setSoundEnabled((prev) => !prev);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-2xl w-full text-center space-y-4">
      {currentHabit ? (
        <>
          <h2 className="text-2xl font-bold">
            {currentHabit.emoji} {currentHabit.name}
          </h2>

          <button
            onClick={handleClick}
            disabled={checkedToday}
            className={`px-8 py-3 rounded-full text-white font-bold shadow-lg transition transform duration-200 ${
              checkedToday
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-linear-to-r from-pink-400 to-red-500 hover:scale-105 hover:from-pink-500 hover:to-red-600"
            }`}
          >
            {checkedToday ? "Already Completed ✅" : "Check In ✅"}
          </button>

          <p className="text-lg font-semibold">
            Current Streak: {currentStreak} 🔥
          </p>

          <button
            onClick={toggleSound}
            className="mt-2 px-4 py-1 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          >
            {soundEnabled ? "🔊 Sound On" : "🔇 Muted"}
          </button>
        </>
      ) : (
        <p className="text-gray-500">Select a habit above to start tracking!</p>
      )}
    </div>
  );
};

export default CheckInCard;
