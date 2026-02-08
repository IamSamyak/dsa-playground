export default function ComplexityTable() {
  return (
    <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
      <h2 className="text-xl font-bold tracking-tight mb-6">
        Complexity Quick Reference
      </h2>

      <div className="overflow-x-auto no-scrollbar">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] uppercase font-bold text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <th className="pb-3 px-2">Algorithm</th>
              <th className="pb-3 px-2">Best</th>
              <th className="pb-3 px-2">Average</th>
              <th className="pb-3 px-2">Worst</th>
              <th className="pb-3 px-2">Space</th>
            </tr>
          </thead>

          <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-800/50">
            <tr>
              <td className="py-3 px-2 font-medium">Quick Sort</td>
              <td className="py-3 px-2 font-mono text-emerald-500 text-xs">
                Ω(n log n)
              </td>
              <td className="py-3 px-2 font-mono text-yellow-500 text-xs">
                Θ(n log n)
              </td>
              <td className="py-3 px-2 font-mono text-red-500 text-xs">
                O(n²)
              </td>
              <td className="py-3 px-2 font-mono text-slate-500 text-xs">
                O(log n)
              </td>
            </tr>

            <tr>
              <td className="py-3 px-2 font-medium">Binary Search</td>
              <td className="py-3 px-2 font-mono text-emerald-500 text-xs">
                Ω(1)
              </td>
              <td className="py-3 px-2 font-mono text-emerald-500 text-xs">
                Θ(log n)
              </td>
              <td className="py-3 px-2 font-mono text-emerald-500 text-xs">
                O(log n)
              </td>
              <td className="py-3 px-2 font-mono text-slate-500 text-xs">
                O(1)
              </td>
            </tr>

            <tr>
              <td className="py-3 px-2 font-medium">Heap Sort</td>
              <td className="py-3 px-2 font-mono text-emerald-500 text-xs">
                Ω(n log n)
              </td>
              <td className="py-3 px-2 font-mono text-emerald-500 text-xs">
                Θ(n log n)
              </td>
              <td className="py-3 px-2 font-mono text-emerald-500 text-xs">
                O(n log n)
              </td>
              <td className="py-3 px-2 font-mono text-slate-500 text-xs">
                O(1)
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
