export default function ContestEssentials() {
  return (
    <section>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold tracking-tight">
            Contest Essentials
          </h2>
          <span className="px-2 py-0.5 bg-red-500/10 text-red-500 text-[10px] font-black uppercase rounded border border-red-500/20">
            Verified
          </span>
        </div>

        <button className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors">
          <span className="material-symbols-outlined text-lg">settings</span>
          <span className="text-sm font-medium">Configure Essentials</span>
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <CodeSnippet />
        <EssentialsList />
      </div>
    </section>
  );
}

/* ================= CODE SNIPPET ================= */

function CodeSnippet() {
  return (
    <div className="xl:col-span-2 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
      {/* Top Bar */}
      <div className="bg-slate-800/60 px-4 py-2 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-slate-400">
            fast_io.cpp
          </span>
          <span className="text-[10px] font-bold text-slate-500 uppercase">
            C++ 17+
          </span>
        </div>

        <button
          onClick={() =>
            navigator.clipboard.writeText(CODE)
          }
          className="flex items-center gap-2 bg-primary/20 hover:bg-primary/30 text-primary text-[10px] font-bold py-1 px-3 rounded transition-all"
        >
          <span className="material-symbols-outlined text-sm">
            content_copy
          </span>
          COPY SNIPPET
        </button>
      </div>

      {/* Code Area */}
      <div className="bg-[#0d1117] p-4 text-sm font-mono leading-relaxed text-slate-300 overflow-x-auto">
        <pre>{CODE}</pre>
      </div>
    </div>
  );
}

const CODE = `#include <bits/stdc++.h>
using namespace std;

void fast_io() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    cout.tie(NULL);
}`;

/* ================= SIDE LIST ================= */

function EssentialsList() {
  const items = [
    {
      title: "Template Header",
      subtitle: "Includes & Defines",
      icon: "description",
    },
    {
      title: "Large Factorials",
      subtitle: "Modular Arithmetic",
      icon: "calculate",
    },
    {
      title: "Disjoint Set Union",
      subtitle: "Union-Find",
      icon: "grid_view",
    },
  ];

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.title}
          className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between group hover:border-primary/50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="size-10 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">
                {item.icon}
              </span>
            </div>

            <div>
              <h4 className="font-bold text-sm">
                {item.title}
              </h4>
              <p className="text-[10px] text-slate-500 uppercase font-semibold">
                {item.subtitle}
              </p>
            </div>
          </div>

          <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">
            chevron_right
          </span>
        </div>
      ))}
    </div>
  );
}
