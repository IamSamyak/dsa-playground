import RecentCard from "./RecentCard";

const data = [
  { tag: "Graph", title: "Dijkstra's PQ", usage: "Used 12m ago" },
  { tag: "Tree", title: "Segment Tree", usage: "Used 2h ago" },
];

export default function RecentlyUsed() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Recently Used</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map((item) => (
          <RecentCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
