import { BrowserRouter as Router } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-800 antialiased">
        <main className="flex-grow w-full" />
        <div className="bg-slate-200 text-center p-4 text-sm text-slate-600">
          &copy; {new Date().getFullYear()} Air Quality Prediction. All rights reserved.
        </div>
      </div>
    </Router>
  );
}

export default App;
