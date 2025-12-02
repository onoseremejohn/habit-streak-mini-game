import React from "react";
import type { Habit } from "../types";

interface HabitSelectorProps {
  habits: Habit[];
  selectedHabitId: string | null;
  onSelectHabit: (habitId: string) => void;
}

const HabitSelector: React.FC<HabitSelectorProps> = ({
  habits,
  selectedHabitId,
  onSelectHabit,
}) => {
  return (
    <div className="flex space-x-4 p-4 overflow-x-auto">
      {habits.map((habit) => (
        <button
          key={habit.id}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full shadow-md transform transition-all duration-200 hover:scale-105  ${
            selectedHabitId === habit.id
              ? "bg-linear-to-r from-green-400 to-green-500 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
          onClick={() => onSelectHabit(habit.id)}
        >
          <span className="text-lg">{habit.emoji}</span>
          <span className="font-semibold">{habit.name}</span>
        </button>
      ))}
    </div>
  );
};

export default HabitSelector;
