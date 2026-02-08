export default function PracticeMode() {
  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">

      {/* Header */}
      <header className="px-8 py-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-xl font-bold">Practice Mode</h1>
        <p className="text-xs text-slate-500">
          Recall algorithms from memory
        </p>
      </header>

      {/* Content */}
      <div className="flex flex-1 overflow-hidden">

        {/* Code Editor */}
        <div className="flex-1 bg-editor-bg border-r border-slate-800">
          <div className="px-4 py-2 text-xs uppercase tracking-widest text-slate-500 border-b border-slate-700">
            Active Editor
          </div>

          <textarea
            className="w-full h-full p-6 bg-editor-bg text-slate-300 font-mono text-sm focus:outline-none"
            spellCheck={false}
            placeholder="// Type Dijkstra from memory..."
          />
        </div>

        {/* Reference Panel */}
        <div className="w-1/2 bg-slate-50 dark:bg-[#080c10] relative">
          <div className="px-4 py-2 text-xs uppercase tracking-widest text-slate-500 border-b border-slate-700">
            Reference (Locked)
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center backdrop-blur bg-black/40">
            <span className="material-symbols-outlined text-4xl text-primary mb-3">
              lock
            </span>
            <p className="text-sm text-slate-300 mb-4">
              Complete your attempt to unlock
            </p>
            <button className="px-6 py-2 bg-slate-800 rounded-lg text-sm font-bold">
              Reveal Solution
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
