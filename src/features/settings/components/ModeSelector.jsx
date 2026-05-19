function ModeSelector({ mode, setMode }) {
  return (
    <div>
      {/* Mobile */}
      <div className="lg:hidden w-full max-w-140px">
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="
            w-full
            rounded-xl
            border
            border-neutral-500
            bg-neutral-950
            px-4
            py-2
            text-center
            text-sm
            text-neutral-100
            outline-none
          "
        >
          <option value="timed">Timed(60s)</option>

          <option value="passage">Passage</option>
        </select>
      </div>

      {/* Desktop */}
      <div className="hidden items-center gap-3 lg:flex">
        <p className="text-sm text-neutral-400">Mode:</p>

        <div className="flex items-center gap-2">
          {/* Timed */}
          <button
            onClick={() => setMode("timed")}
            className={`
              rounded-xl
              px-4
              py-2
              text-sm
              font-medium
              transition
            text-neutral-400

              ${
                mode === "timed"
                  ? "border border-blue-600 bg-blue-600/10 text-blue-400"
                  : "border border-neutral-800 bg-blue-600/10 hover:border-blue-600 hover:text-blue-400"
              }
            `}
          >
            Timed(60s)
          </button>

          {/* Passage */}
          <button
            onClick={() => setMode("passage")}
            className={`
              rounded-xl
              px-4
              py-2
              text-sm
              font-medium
              transition
              text-neutral-400

              ${
                mode === "passage"
                  ? "border border-blue-600 bg-blue-600/10 text-blue-400"
                  : "border border-neutral-800 text-neutral-0 hover:border-blue-600 hover:text-blue-400"
              }
            `}
          >
            Passage
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModeSelector;
