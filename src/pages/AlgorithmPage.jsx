import { useParams, Link } from "react-router-dom";
import algorithms from "../data/graphAlgorithms";

export default function AlgorithmPage() {
  const { slug } = useParams();
  const algo = algorithms[slug];

  if (!algo) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Algorithm not found</h1>
        <p className="text-slate-500 mt-2">
          The requested algorithm does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">

      {/* Header */}
      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {algo.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[10px] font-bold uppercase rounded 
                         bg-blue-100 dark:bg-blue-900/40 
                         text-blue-600 dark:text-blue-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-6">
          <h1 className="text-5xl font-black tracking-tight">
            {algo.title}
          </h1>

          {/* 🔥 VISUALIZE BUTTON */}
          <Link
            to={`/graphs/${slug}/visualize`}
            className="px-6 py-3 bg-primary text-white font-bold rounded-xl
                       hover:opacity-90 transition shadow-lg shadow-primary/30"
          >
            Visualize
          </Link>
        </div>

        <p className="text-xl text-slate-500 dark:text-slate-400">
          {algo.description}
        </p>
      </section>

      {/* Complexity */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800">
          <p className="text-xs uppercase text-slate-400 font-bold">
            Time Complexity
          </p>
          <p className="text-3xl font-mono font-bold mt-2">
            {algo.time}
          </p>
        </div>

        <div className="p-6 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800">
          <p className="text-xs uppercase text-slate-400 font-bold">
            Space Complexity
          </p>
          <p className="text-3xl font-mono font-bold mt-2">
            {algo.space}
          </p>
        </div>
      </section>

      {/* Code */}
      <section className="rounded-xl overflow-hidden border border-slate-800 bg-[#0d1117]">
        <pre className="p-6 text-sm font-mono text-slate-300 overflow-x-auto">
          <code>{algo.code}</code>
        </pre>
      </section>
    </div>
  );
}
