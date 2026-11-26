import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-100">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-teal-600">
          AirGuard
        </Link>
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-slate-600 hover:text-teal-600">Home</Link>
          <Link to="/predict" className="text-teal-600 font-semibold">Start Predict</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
