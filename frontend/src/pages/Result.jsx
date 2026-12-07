import { useLocation, Link } from "react-router-dom";

function Result() {
  const location = useLocation();
  const { result } = location.state || {};

  if (result === undefined) {
    return (
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center bg-white p-10 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">No Data Found</h2>
          <Link to="/predict">Go to Prediction Page</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
        <h1 className="text-3xl font-extrabold">{result.prediction}</h1>
        <p>{(result.probabilities * 100).toFixed(2)}%</p>
      </div>
    </section>
  );
}

export default Result;
