interface AvatarProps {
  currentStreak: number;
  lastCheckInToday: boolean;
  streakBroken: boolean;
}

const Avatar: React.FC<AvatarProps> = ({
  currentStreak,
  lastCheckInToday,
  streakBroken,
}) => {
  let face = "😐"; // neutral default
  let animation = "animate-bob"; // subtle idle

  if (lastCheckInToday) {
    face = "😄"; // happy today
    animation = "animate-bounce";
  } else if (streakBroken) {
    face = "😢"; // streak broken
    // animation = "animate-shake";
  } else if (currentStreak > 0) {
    face = "🙂"; // ongoing streak, not checked today
    // animation = "animate-bob";
  }

  return <div className={`text-6xl my-4 ${animation}`}>{face}</div>;
};

export default Avatar;
