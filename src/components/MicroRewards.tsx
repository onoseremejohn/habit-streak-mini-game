import React from "react";
import confetti from "canvas-confetti";

const triggerConfetti = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
  });
};

interface MicroRewardsProps {
  trigger: boolean;
}

const MicroRewards: React.FC<MicroRewardsProps> = ({ trigger }) => {
  React.useEffect(() => {
    if (trigger) {
      triggerConfetti();
    }
  }, [trigger]);

  return null;
};

export default MicroRewards;
