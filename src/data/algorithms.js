export const algorithms = {
  dijkstra: {
    category: "Graphs",
    title: "Dijkstra's Algorithm",
    description:
      "Single-source shortest path algorithm for graphs with non-negative edge weights.",
    time: "O((V + E) log V)",
    space: "O(V + E)",
    constraints: [
      "Only works with non-negative weights",
      "Use long long for distances to avoid overflow"
    ],
    codeFile: "dijkstra_template.cpp",
    code: `// Dijkstra's Algorithm Template (C++)
const long long INF = 1e18;

void dijkstra(int startNode, vector<vector<pair<int,int>>>& adj) {
    priority_queue<
        pair<long long,int>,
        vector<pair<long long,int>>,
        greater<pair<long long,int>>
    > pq;

    vector<long long> dist(adj.size(), INF);
    dist[startNode] = 0;
    pq.push({0, startNode});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;

        for (auto &edge : adj[u]) {
            int v = edge.first;
            int w = edge.second;
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
}`
  },
};
