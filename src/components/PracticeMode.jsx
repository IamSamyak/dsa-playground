export default function PracticeMode() {
  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">

      {/* HEADER */}
      <header className="px-8 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark/80 backdrop-blur">
        <h1 className="text-xl font-bold">Practice Mode</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Recall algorithms from memory
        </p>
      </header>

      {/* MAIN */}
      <div className="flex flex-1 overflow-hidden">

        {/* ================= CODE EDITOR (ALWAYS DARK) ================= */}
        <div className="flex-1 flex flex-col bg-[#0d1117] border-r border-slate-800">

          {/* Editor Header */}
          <div className="px-4 py-2 text-[11px] font-bold uppercase tracking-widest 
                          text-slate-400 bg-[#0b1220] border-b border-slate-800">
            Active Editor
          </div>

          {/* Editor Area */}
          <textarea
            className="
              flex-1 w-full p-6
              bg-[#0d1117]
              text-slate-200
              font-mono text-sm leading-relaxed
              placeholder:text-slate-500
              focus:outline-none
              caret-primary
            "
            spellCheck={false}
            placeholder="// Type Dijkstra from memory..."
          />
        </div>

        {/* ================= REFERENCE PANEL ================= */}
        <div className="w-1/2 flex flex-col bg-slate-50 dark:bg-[#080c10] relative">

          {/* Reference Header */}
          <div className="px-4 py-2 text-[11px] font-bold uppercase tracking-widest 
                          text-slate-500 bg-slate-100 dark:bg-slate-800/50 
                          border-b border-slate-200 dark:border-slate-700">
            Reference Template
          </div>

          {/* LOCKED OVERLAY */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center 
                          backdrop-blur-md bg-white/70 dark:bg-[#0d1117]/80">

            <div className="size-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-primary">
                lock
              </span>
            </div>

            <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">
              Reference Code Hidden
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mb-6">
              Type your implementation and click “Check” to compare,
              or reveal the solution if you're stuck.
            </p>

            <button className="px-6 py-2 rounded-lg bg-slate-900 text-white 
                               dark:bg-slate-800 hover:bg-slate-700 
                               dark:hover:bg-slate-700 transition 
                               font-bold text-sm">
              Reveal Solution
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
