import { useState } from "react";

function Predict() {
  const [formData, setFormData] = useState({
    temperature: "",
    humidity: "",
    "pm2.5": "",
    pm10: "",
    no2: "",
    so2: "",
    co: "",
    proximity_to_industrial_areas: "",
    population_density: "",
  });

  const fields = {
    temperature: "Temperature (°C)",
    humidity: "Humidity (%)",
    "pm2.5": "PM2.5 (µg/m³)",
    pm10: "PM10 (µg/m³)",
    no2: "NO₂ (ppb)",
    so2: "SO₂ (ppb)",
    co: "CO (ppm)",
    proximity_to_industrial_areas: "Industrial Proximity (km)",
    population_density: "Population Density (people/km²)",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-3xl bg-white p-8 rounded-2xl shadow-xl">
        {Object.keys(formData).map((key) => (
          <div key={key}>
            <label className="block text-sm font-semibold text-slate-700 mb-1">{fields[key]}</label>
            <input type="number" step="any" name={key} value={formData[key]} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-4 py-2.5" />
          </div>
        ))}
      </form>
    </section>
  );
}

export default Predict;
