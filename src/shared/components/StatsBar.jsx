function StatsBar({ time, accuracy, wpm, mode }) {
  return (
    <div className="flex flex-wrap items-center justify-between md:justify-start gap-6 px-6 md:px-0 pt-10 border-b border-neutral-800 md:border-0 pb-6 text-sm md:text-base">
      {/* WPM */}
      <div className="flex items-center flex-col md:flex-row gap-2">
        <span className=" text-neutral-400">WPM:</span>

        <span className="text-xl font-semibold text-neutral-100">{wpm}</span>
      </div>
      <div className="h-7 w-1px bg-neutral-500" />
      {/* Accuracy */}
      <div className="flex items-center flex-col md:flex-row gap-2">
        <span className=" text-neutral-400">Accuracy:</span>

        <span
          className={`text-xl font-semibold ${
            wpm === 0
              ? "text-neutral-100"
              : accuracy >= 95
                ? "text-green-500"
                : "text-red-500"
          }`}
        >
          {accuracy}%
        </span>
      </div>
      <div className="h-7 w-1px bg-neutral-500" />
      {/* Time */}
      <div className="flex items-center flex-col md:flex-row gap-2">
        <span className="text-neutral-400">Time:</span>

        <span
          className={`text-xl font-semibold ${
            wpm > 0 ? "text-yellow-400" : "text-neutral-100"
          }
            `}
        >
          {mode === "timed"
            ? `0:${time.toString().padStart(2, "0")}`
            : `0:${time}`}
        </span>
      </div>
    </div>
  );
}

export default StatsBar;
