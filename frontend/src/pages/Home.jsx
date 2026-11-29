import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <h1 className="text-5xl font-extrabold text-slate-900 mb-6">
        Breathe Smarter, Live Healthier
      </h1>
      <p className="text-lg text-slate-600 mb-10 max-w-2xl">
        Harness the power of artificial intelligence to predict air quality levels in real time.
      </p>
      <Link to="/predict">
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-10 rounded-full">
          Start Prediction
        </button>
      </Link>
    </section>
  );
}

export default Home;
