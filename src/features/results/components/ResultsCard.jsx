import checkIcon from "../../../assets/images/icon-completed.svg";
import confettiPattern from "../../../assets/images/pattern-confetti.svg";
import starPattern1 from "../../../assets/images/pattern-star-1.svg";
import starPattern2 from "../../../assets/images/pattern-star-2.svg";
import trophyIcon from "../../../assets/images/icon-new-pb.svg";
function ResultsCard({
  wpm,
  accuracy,
  correctCharacters,
  incorrectCharacters,
  resetTest,
  isNewBest,
  isFirstTest,
}) {
  return (
    <section className="relative flex flex-col items-center justify-center py-16 text-center overflow-hidden">
      {/* Decorative Patterns */}

      <img
        src={starPattern1}
        alt=""
        className="absolute left-10 top-24 w-6 md:w-8"
      />

      <img
        src={starPattern2}
        alt=""
        className="absolute bottom-10 right-10 w-8 md:w-10"
      />

      {isNewBest && (
        <img
          src={confettiPattern}
          alt=""
          className="pointer-events-none absolute bottom-0 left-1/2 w-full max-w-3xl -translate-x-1/2"
        />
      )}

      <div
        className={`
            mb-8 flex h-24 w-24 items-center justify-center rounded-full

            ${isNewBest ? "" : "bg-green-500/20"}
          `}
      >
        <div
          className={`
              flex h-16 w-16 items-center justify-center rounded-full
              ${isNewBest ? "" : "bg-green-500"}
              `}
        >
          <img
            src={isNewBest ? trophyIcon : checkIcon}
            alt="Result Icon"
            className="w-s10"
          />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-neutral-100 md:text-4xl">
        {isNewBest
          ? "High Score Smashed!"
          : isFirstTest
            ? "Baseline Established!"
            : "Test Complete!"}
      </h2>

      {/* Subtitle */}

      <p className="mt-4 max-w-md text-sm text-neutral-400 md:text-base">
        {isNewBest
          ? "You're getting faster. That was incredible typing."
          : isFirstTest
            ? "You've set the bar. Now the real challenge begins."
            : "Solid run. Keep pushing to beat your high score."}
      </p>

      {/* Stats */}

      <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-4 px-5 md:grid-cols-3">
        {/* WPM */}

        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 text-left">
          <p className="text-sm text-neutral-400">WPM:</p>

          <h3 className="mt-3 text-3xl font-bold text-neutral-0">{wpm}</h3>
        </div>

        {/* Accuracy */}

        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 text-left">
          <p className="text-sm text-neutral-400">Accuracy:</p>

          <h3 className="mt-3 text-3xl font-bold text-red-500">{accuracy}%</h3>
        </div>

        {/* Characters */}

        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 text-left">
          <p className="text-sm text-neutral-400">Characters</p>

          <h3 className="mt-3 text-3xl font-bold">
            <span className="text-green-500">{correctCharacters}</span>

            <span className="text-red-500">/{incorrectCharacters}</span>
          </h3>
        </div>
      </div>

      {/* Restart Button */}

      <button
        onClick={resetTest}
        className="
          mt-12
          flex
          items-center
          gap-2
          rounded-2xl
          bg-neutral-100
          px-6
          py-3
          text-lg
          font-semibold
          text-neutral-900
          transition
          hover:scale-105
          active:scale-95
        "
      >
        {isFirstTest ? "Beat This Score" : "Go Again"} ↻
      </button>
    </section>
  );
}

export default ResultsCard;
