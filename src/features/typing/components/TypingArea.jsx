import passages from "../../../data/passages.json";
import ResultsCard from "../../results/components/ResultsCard";
import { useEffect, useState } from "react";

function TypingArea({
  mode,
  time,
  setTime,
  setAccuracy,
  setWpm,
  difficulty,
  bestWpm,
  setBestWpm,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Get passages based on difficulty
  const selectedPassages = passages[difficulty];
  const [typedCharacters, setTypedCharacters] = useState([]);
  const [isActive, setIsActive] = useState(false);

  const [randomPassage, setRandomPassage] = useState(
    selectedPassages[Math.floor(Math.random() * selectedPassages.length)],
  );
  const correctCharacters = typedCharacters.filter(
    (char) => char.correct,
  ).length;
  const accuracy =
    typedCharacters.length === 0
      ? 100
      : Math.round((correctCharacters / typedCharacters.length) * 100);
  const minutes = mode === "timed" ? (60 - time) / 60 : time / 60;
  const wpm = minutes > 0 ? Math.round(correctCharacters / 5 / minutes) : 0;
  const [isFinished, setIsFinished] = useState(false);
  const resetTest = () => {
    const newPassage =
      selectedPassages[Math.floor(Math.random() * selectedPassages.length)];
    setRandomPassage(newPassage);
    setCurrentIndex(0);
    setTypedCharacters([]);
    setIsActive(false);
    setIsFinished(false);
    setAccuracy(100);
    setWpm(0);
    if (mode === "timed") {
      setTime(60);
    }
    if (mode === "passage") {
      setTime(0);
    }
  };
  const [resultType, setResultType] = useState("");
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isFinished) return;
      if (!isActive) return;
      if (e.key.length > 1 && e.key !== "Backspace") {
        return;
      }
      if (e.key === "Backspace") {
        if (currentIndex === 0) return;

        setTypedCharacters((prev) => prev.slice(0, -1));

        setCurrentIndex((prev) => prev - 1);

        return;
      }

      const expectedChar = randomPassage.text.split("")[currentIndex];

      const isCorrect = e.key === expectedChar;

      setTypedCharacters((prev) => [
        ...prev,
        {
          char: e.key,
          correct: isCorrect,
        },
      ]);

      setCurrentIndex((prev) => prev + 1);
      if (currentIndex + 1 >= randomPassage.text.length) {
        setIsFinished(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, randomPassage, isActive]);

  useEffect(() => {
    if (!isActive) return;
    if (isFinished) return;

    const timer = setInterval(() => {
      if (mode === "timed") {
        setTime((prev) => {
          if (prev <= 0) {
            clearInterval(timer);
            return 0;
          }

          return prev - 1;
        });
      }

      if (mode === "passage") {
        setTime((prev) => prev + 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, mode, setTime, isFinished]);

  useEffect(() => {
    if (mode === "timed" && time <= 0) {
      setIsFinished(true);
    }
  }, [time, mode]);

  useEffect(() => {
    setAccuracy(accuracy);
  }, [accuracy, setAccuracy]);
  useEffect(() => {
    setWpm(wpm);
  }, [wpm, setWpm]);
  useEffect(() => {
    const newPassage =
      selectedPassages[Math.floor(Math.random() * selectedPassages.length)];

    setRandomPassage(newPassage);

    setCurrentIndex(0);

    setTypedCharacters([]);

    setIsFinished(false);

    setIsActive(false);

    setAccuracy(100);

    setWpm(0);

    if (mode === "timed") {
      setTime(60);
    }

    if (mode === "passage") {
      setTime(0);
    }
  }, [difficulty, mode]);
  useEffect(() => {
    if (!isFinished) return;

    if (bestWpm === 0) {
      setResultType("baseline");

      localStorage.setItem("bestWpm", wpm);

      setBestWpm(wpm);

      return;
    }

    if (wpm > bestWpm) {
      setResultType("new-best");

      localStorage.setItem("bestWpm", wpm);

      setBestWpm(wpm);

      return;
    }

    setResultType("normal");
  }, [isFinished]);
  return (
    <section className="relative mx-auto min-h-[350px] max-w-4xl px-5 mt-10 overflow-hidden rounded-2xl">
      {isFinished ? (
        <ResultsCard
          wpm={wpm}
          accuracy={accuracy}
          correctCharacters={correctCharacters}
          incorrectCharacters={typedCharacters.length - correctCharacters}
          resetTest={resetTest}
          isNewBest={resultType === "new-best"}
          isFirstTest={resultType === "baseline"}
        />
      ) : (
        <>
          <div
            className={`mx-auto max-w-4xl text-xl cursor-text leading-relaxed md:text-2xl text-neutral-500 ${isActive ? "blur-0" : "blur-[2px]"}`}
          >
            {randomPassage.text.split("").map((char, index) => (
              <span
                key={index}
                className={`
            ${typedCharacters[index]?.correct ? "text-green-500" : ""}

            ${
              typedCharacters[index] && !typedCharacters[index]?.correct
                ? "text-red-500 underline"
                : ""
            }

              ${index === currentIndex ? "bg-blue-600/30" : ""}
              `}
              >
                {char}
              </span>
            ))}
          </div>

          {/* Overlay */}

          <div
            onClick={() => setIsActive(true)}
            className={`absolute inset-0 flex flex-col 
          items-center justify-start pt-32 
          transition-opacity duration-300 
          md:justify-center md:pt-0
          ${isActive ? "pointer-events-none opacity-0" : "opacity-100"}
          `}
          >
            <button
              onClick={() => setIsActive(true)}
              className="
            rounded-2xl
            bg-blue-600
            px-6
            py-3
            text-lg
            font-semibold
            text-white
            transition
            hover:bg-blue-400
          "
            >
              Start Typing Test
            </button>
            <p className="mt-4 text-sm text-neutral-400 md:text-base">
              Or click the text and start typing
            </p>
          </div>
          {isActive && !isFinished && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={resetTest}
                className="
                  flex items-center gap-2
                  rounded-xl
                  bg-neutral-800
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-neutral-0
                  transition
                  hover:bg-neutral-700
                "
              >
                Restart Test ↻
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default TypingArea;
