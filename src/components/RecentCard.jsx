import { Link } from "react-router-dom";

export default function RecentCard({ title, tag }) {
  return (
    <Link
      to="/graphs/dijkstra"
      className="block bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 p-5 rounded-xl hover:border-primary transition"
    >
      <h3 className="font-bold">{title}</h3>
      <p className="text-xs text-slate-500">{tag}</p>
    </Link>
  );
}
