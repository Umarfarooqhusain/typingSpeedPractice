function DifficultySelector({ difficulty, setDifficulty }) {
  return (
    <div>
      <div className="lg:hidden w-full ">
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className=" w-full rounded-xl border bg-neutral-950 border-neutral-500 text-sm text-neutral-100 outline-none px-4 py-2 text-center lg:hidden"
        >
          <option value="easy">Easy</option>

          <option value="medium">Medium</option>

          <option value="hard">Hard</option>
        </select>
      </div>

      <div className="lg:flex items-center gap-3 hidden">
        <p className="text-sm text-neutral-400">Difficulty:</p>

        <div className="flex items-center gap-2">
          {/* Easy */}
          <button
            onClick={() => setDifficulty("easy")}
            className={`
              rounded-xl
              px-4
              py-2
              text-sm
              font-medium
              transition
              text-neutral-400

                ${
                  difficulty === "easy"
                    ? "border border-blue-600 bg-blue-600/10 text-blue-400"
                    : "border border-neutral-800 text-neutral-0 hover:border-blue-600 hover:text-blue-400"
                }
              `}
          >
            Easy
          </button>
          {/* Medium */}
          <button
            onClick={() => setDifficulty("medium")}
            className={`
                rounded-xl
                px-4
                py-2
                text-sm
                font-medium
                transition
              text-neutral-400

                    ${
                      difficulty === "medium"
                        ? "border border-blue-600 bg-blue-600/10 text-blue-400"
                        : "border border-neutral-800 text-neutral-0 hover:border-blue-600 hover:text-blue-400"
                    }
                  `}
          >
            Medium
          </button>

          {/* Hard */}
          <button
            onClick={() => setDifficulty("hard")}
            className={`
              rounded-xl
              px-4
              py-2
              text-sm
              font-medium
              transition
              text-neutral-400

                ${
                  difficulty === "hard"
                    ? "border border-blue-600 bg-blue-600/10 text-blue-400"
                    : "border border-neutral-800 text-neutral-0 hover:border-blue-600 hover:text-blue-400"
                }
              `}
          >
            Hard
          </button>
        </div>
      </div>
    </div>
  );
}

export default DifficultySelector;
