import sys
from pathlib import Path

from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app import app  # noqa: E402

client = TestClient(app)

SAMPLE_GOOD = {
    "temperature": 23.1,
    "humidity": 66.2,
    "pm2.5": 30.0,
    "pm10": 36.4,
    "no2": 16.2,
    "so2": 5.2,
    "co": 1.07,
    "proximity_to_industrial_areas": 17.1,
    "population_density": 210,
}

SAMPLE_HAZARDOUS = {
    "temperature": 40.0,
    "humidity": 93.2,
    "pm2.5": 17.8,
    "pm10": 45.6,
    "no2": 26.8,
    "so2": 23.5,
    "co": 2.49,
    "proximity_to_industrial_areas": 2.5,
    "population_density": 865,
}


def test_home_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "running"


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data == {
        "status": "healthy",
        "model_loaded": True,
        "scaler_loaded": True,
    }


def test_predict_good_sample():
    response = client.post("/predict", json=SAMPLE_GOOD)
    assert response.status_code == 200
    data = response.json()
    assert data["prediction"] in {"Good", "Moderate", "Poor", "Hazardous"}
    assert 0.0 <= data["probabilities"] <= 1.0
    assert data["confidence_level"] in {"High", "Moderate", "Low"}
    assert set(data["class_probabilities"].keys()) == {
        "Good",
        "Moderate",
        "Poor",
        "Hazardous",
    }
    assert abs(sum(data["class_probabilities"].values()) - 1.0) < 1e-3


def test_predict_trailing_slash_and_field_name_alias():
    payload = {**SAMPLE_HAZARDOUS}
    payload["pm25"] = payload.pop("pm2.5")
    response = client.post("/predict/", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["prediction"] in {"Good", "Moderate", "Poor", "Hazardous"}


def test_predict_rejects_negative_pollutants():
    bad_payload = {**SAMPLE_GOOD, "pm2.5": -5.0}
    response = client.post("/predict", json=bad_payload)
    assert response.status_code == 422


def test_predict_rejects_float_population_density():
    bad_payload = {**SAMPLE_GOOD, "population_density": 210.5}
    response = client.post("/predict", json=bad_payload)
    assert response.status_code == 422
