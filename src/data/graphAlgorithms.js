const algorithms = {
  "dijkstra": {
    title: "Dijkstra's Algorithm",
    tags: ["Graph", "Shortest Path"],
    description:
      "Single-source shortest path algorithm for graphs with non-negative edge weights.",
    time: "O((V + E) log V)",
    space: "O(V + E)",
    code: `void dijkstra(int src) {
  priority_queue<pair<int,int>> pq;
  vector<int> dist(n, INF);
  dist[src] = 0;
  pq.push({0, src});

  while (!pq.empty()) {
    auto [d, u] = pq.top();
    pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push({dist[v], v});
      }
    }
  }
}`,
  },

  "bellman-ford": {
    title: "Bellman–Ford Algorithm",
    tags: ["Graph", "Shortest Path"],
    description:
      "Handles negative weights and detects negative cycles.",
    time: "O(VE)",
    space: "O(V)",
    code: "// Bellman-Ford implementation",
  },
};

export default algorithms;
