const RAW_BASE = import.meta.env.VITE_API_URL ?? "/api";
const API_BASE = RAW_BASE.replace(/\/+$/, "");

function extractErrorMessage(payload, fallback) {
  if (!payload) return fallback;
  if (typeof payload.detail === "string") return payload.detail;
  if (Array.isArray(payload.detail) && payload.detail.length > 0) {
    return payload.detail
      .map((item) => {
        const loc = Array.isArray(item.loc)
          ? item.loc.filter((part) => part !== "body").join(".")
          : "";
        return loc ? `${loc}: ${item.msg}` : item.msg;
      })
      .join(" | ");
  }
  return fallback;
}

export async function checkApiHealth() {
  try {
    const response = await fetch(`${API_BASE}/health`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return { online: false };
    const data = await response.json();
    return {
      online: data.status === "healthy" && data.model_loaded && data.scaler_loaded,
      ...data,
    };
  } catch {
    return { online: false };
  }
}

export async function predictAirQuality(formValues) {
  const payload = {
    temperature: Number(formValues.temperature),
    humidity: Number(formValues.humidity),
    "pm2.5": Number(formValues["pm2.5"]),
    pm10: Number(formValues.pm10),
    no2: Number(formValues.no2),
    so2: Number(formValues.so2),
    co: Number(formValues.co),
    proximity_to_industrial_areas: Number(formValues.proximity_to_industrial_areas),
    population_density: Number.parseInt(formValues.population_density, 10),
  };

  let response;
  try {
    response = await fetch(`${API_BASE}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Unable to reach the prediction service. Verify the backend server is running and try again."
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Non-JSON response body (e.g. 502 HTML from proxy)
  }

  if (!response.ok) {
    throw new Error(
      extractErrorMessage(
        data,
        `Prediction request failed with status ${response.status}.`
      )
    );
  }

  if (!data || typeof data.prediction !== "string" || typeof data.probabilities !== "number") {
    throw new Error("Received an unexpected response format from the prediction API.");
  }

  return data;
}
