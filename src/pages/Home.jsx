import DifficultySelector from "../features/settings/components/DifficultySelector";
import ModeSelector from "../features/settings/components/ModeSelector";
import TypingArea from "../features/typing/components/TypingArea";
import Header from "../shared/components/Header";
import StatsBar from "../shared/components/StatsBar";
import { useEffect, useState } from "react";
function Home() {
  const [mode, setMode] = useState("timed");
  const [time, setTime] = useState(60);
  const [accuracy, setAccuracy] = useState(100);
  const [wpm, setWpm] = useState(0);
  const [difficulty, setDifficulty] = useState("easy");
  const [bestWpm, setBestWpm] = useState(
    Number(localStorage.getItem("bestWpm")) || 0,
  );
  useEffect(() => {
    if (mode === "timed") {
      setTime(60);
    }

    if (mode === "passage") {
      setTime(0);
    }
  }, [mode]);
  return (
    <div className="md:px-30">
      <Header bestWpm={bestWpm} />
      <div className="md:flex justify-between">
        <StatsBar accuracy={accuracy} time={time} wpm={wpm} />
        <section className="mt-6 flex flex-row items-center justify-center gap-4 px-5 md:px-0">
          <div className="flex-1">
            <DifficultySelector
              difficulty={difficulty}
              setDifficulty={setDifficulty}
            />
          </div>
          <div className="flex-1">
            <ModeSelector mode={mode} setMode={setMode} />
          </div>
        </section>
      </div>
      <TypingArea
        mode={mode}
        time={time}
        setTime={setTime}
        setAccuracy={setAccuracy}
        setWpm={setWpm}
        difficulty={difficulty}
        bestWpm={bestWpm}
        setBestWpm={setBestWpm}
      />
    </div>
  );
}

export default Home;
