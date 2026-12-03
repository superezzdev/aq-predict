import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Predict() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    temperature: "", humidity: "", "pm2.5": "", pm10: "",
    no2: "", so2: "", co: "", proximity_to_industrial_areas: "", population_density: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/predict/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      navigate("/result", { state: { result } });
    } catch (error) {
      console.error("Prediction error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-xl">
        <button type="submit" disabled={loading}>Predict Air Quality</button>
      </form>
    </section>
  );
}

export default Predict;
