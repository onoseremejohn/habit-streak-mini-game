import React, { useEffect } from "react";
import type { HabitState } from "../types";

interface HistoryModalProps {
  habitState: HabitState;
  onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ habitState, onClose }) => {
  const sortedHistory = [...habitState.history].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Close modal when clicking backdrop
  const handleBackdropClick = () => {
    onClose();
  };

  // Prevent clicks inside modal from closing
  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-0 overflow-hidden max-h-[80vh] flex flex-col"
        onClick={handleModalClick}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white z-10 shadow-md p-4 text-center">
          <h2 className="text-2xl font-bold">Check-In History</h2>
        </div>

        {/* Scrollable List */}
        <ul className="overflow-y-auto p-4 flex-1 space-y-3">
          {sortedHistory.length === 0 && (
            <li className="text-gray-500 text-center">No check-ins yet</li>
          )}
          {sortedHistory.map((entry, idx) => {
            const habit = habitState.habits.find((h) => h.id === entry.habitId);
            return (
              <li
                key={idx}
                className="flex justify-between items-center p-3 bg-gray-100 rounded-xl shadow-sm"
              >
                <span className="flex items-center space-x-2">
                  <span className="text-xl">{habit?.emoji}</span>
                  <span>{habit?.name}</span>
                </span>
                <span className="font-semibold">{entry.points} ⭐</span>
                <span className="text-gray-500 text-sm">{entry.date}</span>
              </li>
            );
          })}
        </ul>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="mt-2 w-full bg-red-400 hover:bg-red-500 text-white font-bold py-2 rounded-b-2xl transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default HistoryModal;
