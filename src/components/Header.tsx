import React from "react";
import type { Habit } from "../types";

interface HeaderProps {
  totalPoints: number;
  currentStreak: number;
  currentHabit: Habit | undefined;
}

const Header: React.FC<HeaderProps> = ({
  totalPoints,
  currentStreak,
  //   currentHabit,
}) => {
  return (
    <div className="w-full text-center mb-4">
      <h1 className="text-3xl font-extrabold text-black drop-shadow-lg">
        Habit Streak Mini-Game
      </h1>
      <div className="mt-2 flex justify-center space-x-6">
        <div className="text-gray-600 font-semibold text-lg drop-shadow-md">
          Points: {totalPoints} ⭐
        </div>
        <div className="text-gray-600 font-semibold text-lg drop-shadow-md">
          Streak: {currentStreak} 🔥
        </div>
      </div>
    </div>
  );
};

export default Header;
