import React from "react";

interface ProgressBarProps {
  currentPoints: number;
  pointsPerLevel?: number; // points needed to fill the bar
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  currentPoints,
  pointsPerLevel = 50,
}) => {
  const progress =
    Math.min((currentPoints % pointsPerLevel) / pointsPerLevel, 1) * 100;

  return (
    <div className="w-72 h-6 bg-gray-300 rounded-full overflow-hidden my-4 shadow-inner">
      <div
        className="h-full bg-green-400 transition-all duration-500"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
