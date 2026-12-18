import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Predict from "./pages/Predict";
import Result from "./pages/Result";

function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        <Navbar />
        <main className="w-full flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/predict" element={<Predict />} />
            <Route path="/result" element={<Result />} />
          </Routes>
        </main>

        <footer className="border-t border-slate-200/80 bg-white py-5 text-center text-xs text-slate-500">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
            <span>
              &copy; {new Date().getFullYear()} AirGuard Environmental Intelligence
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              FastAPI · RobustScaler · Weighted Voting Ensemble
            </span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
