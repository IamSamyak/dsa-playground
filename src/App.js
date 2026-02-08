import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Dashboard from "./components/Dashboard";
import PracticeMode from "./pages/PracticeMode";
import AlgorithmPage from "./pages/AlgorithmPage";
import AlgorithmVisualizer from "./pages/AlgorithmVisualizer";

export default function App() {
  return (
    <Router>
      <div className="flex h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 overflow-hidden">

        {/* Sidebar */}
        <Sidebar />

        {/* Main layout */}
        <div className="flex-1 flex flex-col">
          <TopBar />

          <main className="flex-1 overflow-y-auto px-8 py-6">
            <Switch>
              <Route exact path="/" component={Dashboard} />
              <Route path="/practice" component={PracticeMode} />

              {/* 🔥 VISUALIZER (must be first) */}
              <Route
                path="/graphs/:slug/visualize"
                component={AlgorithmVisualizer}
              />

              {/* Algorithm page */}
              <Route
                path="/graphs/:slug"
                component={AlgorithmPage}
              />
            </Switch>
          </main>
        </div>

      </div>
    </Router>
  );
}
