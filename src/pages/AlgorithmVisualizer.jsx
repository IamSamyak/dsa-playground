import { useParams } from "react-router-dom";

export default function AlgorithmVisualizer() {
  const { slug } = useParams();
  const title = slug.replace(/-/g, " ").toUpperCase();

  return (
    <div className="h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 overflow-hidden">

      {/* ───────────── TOP BAR ───────────── */}
      <header className="flex items-center justify-between px-6 py-3 dark:bg-panel-dark border-b border-slate-200 dark:border-border-dark">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">account_tree</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            AlgoVisualizer
          </h1>
        </div>
      </header>

      {/* ───────────── BREADCRUMB ───────────── */}
      <div className="flex items-center justify-between px-6 py-2 bg-slate-50 dark:bg-background-dark/50 border-b border-slate-200 dark:border-border-dark">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>Library</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span>Graphs</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-slate-900 dark:text-slate-200 font-bold">
            {title}
          </span>
        </div>

        <span className="text-xs text-slate-500 dark:text-slate-400">
          Complexity:{" "}
          <span className="text-primary font-mono">O(V + E)</span>
        </span>
      </div>

      {/* ───────────── MAIN ───────────── */}
      <main className="flex flex-1 overflow-hidden">

        {/* ───────── LEFT SIDEBAR ───────── */}
        <aside className="w-72 bg-white dark:bg-panel-dark border-r border-slate-200 dark:border-border-dark flex flex-col">
          <div className="p-4 space-y-6 flex-1 overflow-y-auto">

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Input Configuration
              </h3>

              <label className="text-sm font-medium">Source Node</label>
              <select className="mt-2 w-full rounded-lg bg-slate-100 dark:bg-background-dark text-slate-900 dark:text-slate-200 border-none focus:ring-2 focus:ring-primary">
                <option>Node 0</option>
                <option>Node 1</option>
                <option>Node 2</option>
              </select>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Current State
              </h3>

              <div className="bg-slate-50 dark:bg-background-dark rounded-lg p-3 font-mono text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Queue</span>
                  <span className="text-primary">[4, 5, 6]</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Visited</span>
                  <span className="dark:text-slate-300">{`{0,1,2,3}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Active</span>
                  <span className="text-amber-500">Node 3</span>
                </div>
              </div>
            </div>

          </div>
        </aside>

        {/* ───────── VISUALIZATION ───────── */}
        <section className="flex-1 flex flex-col bg-slate-50 dark:bg-background-dark">

          {/* Canvas */}
          <div className="flex-1 flex items-center justify-center p-10">
            <svg
              viewBox="0 0 800 500"
              className="w-full h-full max-w-3xl"
            >
              {/* Edges */}
              <line x1="400" y1="50" x2="200" y2="150"
                stroke="currentColor"
                className="text-slate-300 dark:text-slate-700"
                strokeWidth="2"
              />
              <line x1="400" y1="50" x2="600" y2="150"
                stroke="currentColor"
                className="text-slate-300 dark:text-slate-700"
                strokeWidth="2"
              />
              <line x1="200" y1="150" x2="100" y2="300"
                stroke="currentColor"
                className="text-primary"
                strokeWidth="2"
              />

              {/* Nodes */}
              <circle cx="400" cy="50" r="24"
                className="fill-slate-200 dark:fill-slate-800 stroke-primary stroke-2"
              />
              <text x="400" y="55" textAnchor="middle"
                className="font-bold fill-slate-900 dark:fill-white">
                0
              </text>

              <circle cx="200" cy="150" r="24"
                className="fill-slate-200 dark:fill-slate-800 stroke-primary stroke-2"
              />
              <text x="200" y="155" textAnchor="middle"
                className="font-bold fill-slate-900 dark:fill-white">
                1
              </text>

              <circle cx="100" cy="300" r="28"
                className="fill-primary stroke-white stroke-2"
              />
              <text x="100" y="305" textAnchor="middle"
                className="fill-white font-bold">
                3
              </text>
            </svg>
          </div>

          {/* Controls */}
          <div className="p-6 bg-white dark:bg-panel-dark border-t border-slate-200 dark:border-border-dark flex items-center gap-4">
            <button className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-105 transition">
              <span className="material-symbols-outlined text-3xl">
                play_arrow
              </span>
            </button>

            <input
              type="range"
              className="flex-1 h-1.5 bg-slate-200 dark:bg-background-dark rounded-lg accent-primary"
            />

            <span className="font-mono text-sm text-slate-600 dark:text-slate-300">
              Step 14 / 28
            </span>
          </div>
        </section>

        {/* ───────── PSEUDOCODE ───────── */}
        <aside className="w-80 bg-white dark:bg-panel-dark border-l border-slate-200 dark:border-border-dark flex flex-col">
          <div className="p-4 text-xs font-bold uppercase tracking-wider text-slate-400">
            Pseudocode
          </div>

          <pre className="flex-1 bg-slate-50 dark:bg-[#0c141b] text-slate-700 dark:text-slate-300 font-mono text-sm p-4 overflow-y-auto">
{`queue.push(start)
visited[start] = true

while queue not empty:
  u = queue.pop()
  for v in adj[u]:
    if not visited[v]:
      visited[v] = true
      queue.push(v)`}
          </pre>
        </aside>
      </main>
    </div>
  );
}
