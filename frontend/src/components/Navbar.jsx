import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { checkApiHealth } from "../lib/api";
import { AirGuardLogo, ArrowRightIcon } from "./Icons";

function Navbar() {
  const location = useLocation();
  const [apiOnline, setApiOnline] = useState(null);

  useEffect(() => {
    let active = true;
    checkApiHealth().then((res) => {
      if (active) setApiOnline(res.online);
    });
    return () => {
      active = false;
    };
  }, [location.pathname]);

  const navLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `text-sm font-medium transition-colors duration-200 ${
      isActive ? "text-slate-900 font-semibold" : "text-slate-500 hover:text-slate-900"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
        >
          <AirGuardLogo className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-slate-900 leading-none">
              AirGuard
            </span>
            <span className="text-[11px] font-medium text-slate-400 tracking-wide">
              Environmental AI
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-6" aria-label="Main navigation">
          <Link to="/" className={navLinkClass("/")}>
            Overview
          </Link>
          <Link to="/predict" className={navLinkClass("/predict")}>
            Analyzer
          </Link>

          <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
            <span
              className={`h-2 w-2 rounded-full ${
                apiOnline === true
                  ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]"
                  : apiOnline === false
                  ? "bg-rose-500"
                  : "bg-slate-300 animate-pulse"
              }`}
            />
            <span>
              {apiOnline === true
                ? "Model Online"
                : apiOnline === false
                ? "API Offline"
                : "Checking API"}
            </span>
          </div>

          <Link
            to="/predict"
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
              location.pathname === "/predict"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-teal-600 text-white shadow-sm hover:bg-teal-700 hover:shadow"
            }`}
          >
            <span>Run Analysis</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
