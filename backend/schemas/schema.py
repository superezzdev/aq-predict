from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class PredictionModel(BaseModel):
    """Environmental and demographic input features for air quality prediction."""

    model_config = ConfigDict(
        populate_by_name=True,
        json_schema_extra={
            "example": {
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
        },
    )

    temperature: float = Field(
        ..., ge=-50.0, le=80.0, description="Ambient temperature in °C"
    )
    humidity: float = Field(
        ..., ge=0.0, le=150.0, description="Relative humidity percentage"
    )
    pm25: float = Field(
        ..., alias="pm2.5", ge=0.0, le=2000.0, description="PM2.5 concentration (µg/m³)"
    )
    pm10: float = Field(
        ..., ge=0.0, le=2000.0, description="PM10 concentration (µg/m³)"
    )
    no2: float = Field(
        ..., ge=0.0, le=1000.0, description="Nitrogen dioxide concentration (ppb)"
    )
    so2: float = Field(
        ..., ge=0.0, le=1000.0, description="Sulfur dioxide concentration (ppb)"
    )
    co: float = Field(
        ..., ge=0.0, le=100.0, description="Carbon monoxide concentration (ppm)"
    )
    proximity_to_industrial_areas: float = Field(
        ..., ge=0.0, le=500.0, description="Distance to nearest industrial area (km)"
    )
    population_density: int = Field(
        ..., ge=0, le=100000, description="Population density (people/km²)"
    )


class PredictionResponse(BaseModel):
    """Predicted air quality category and calibrated probability breakdown."""

    model_config = ConfigDict(from_attributes=True)

    prediction: Literal["Good", "Moderate", "Poor", "Hazardous"]
    probabilities: float = Field(..., ge=0.0, le=1.0)
    confidence_level: Literal["High", "Moderate", "Low"]
    class_probabilities: dict[str, float]


class HealthResponse(BaseModel):
    """Service readiness and artifact status."""

    status: Literal["healthy", "degraded"]
    model_loaded: bool
    scaler_loaded: bool
