export const StageProgressBar: React.FC<{ stageIndex: number }> = ({
  stageIndex,
}) => {
  // Provided color sequence for 8 stages
  const colors = [
    "#FE4023", // Stage 1 (Index 0)
    "#F83200", // Stage 2
    "#F85700", // Stage 3
    "#F87400", // Stage 4
    "#F8A900", // Stage 5
    "#D2C400", // Stage 6
    "#B1C900", // Stage 7
    "#66C501", // Stage 8 (Index 7)
  ];

  // Calculate width percentage (0-7 index mapped to 12.5% to 100%)
  const progressPercent = ((stageIndex + 1) / 8) * 100;

  // Pick the color based on current stage index
  const currentColor = colors[stageIndex] || colors[0];

  return (
    <div className="w-full h-[7px] bg-slate-100 rounded-full overflow-hidden">
      <div
        className="h-full transition-all duration-500 ease-out rounded-full"
        style={{
          width: `${progressPercent}%`,
          backgroundColor: currentColor,
        }}
      />
    </div>
  );
};
