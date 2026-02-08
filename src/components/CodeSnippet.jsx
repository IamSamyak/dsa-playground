export default function CodeSnippet() {
  return (
    <div className="xl:col-span-2 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
      {/* Header */}
      <div className="bg-slate-800/60 px-4 py-2 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-slate-400">
            fast_io.cpp
          </span>
          <span className="text-[10px] font-bold text-slate-500 uppercase">
            C++ 17+
          </span>
        </div>

        <button className="flex items-center gap-2 bg-primary/20 hover:bg-primary/30 text-primary text-[10px] font-bold py-1 px-3 rounded">
          <span className="material-symbols-outlined text-sm">
            content_copy
          </span>
          COPY SNIPPET
        </button>
      </div>

      {/* Code */}
      <div className="bg-[#0d1117] p-4 text-sm font-mono text-slate-300 overflow-x-auto">
        <pre>
{`#include <bits/stdc++.h>
using namespace std;

void fast_io() {
  ios_base::sync_with_stdio(false);
  cin.tie(NULL);
  cout.tie(NULL);
}`}
        </pre>
      </div>
    </div>
  );
}
