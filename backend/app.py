import logging
import os

import pandas as pd
import uvicorn
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from schemas.schema import HealthResponse, PredictionModel, PredictionResponse
from services.predictor import predictor
from services.preprocessing import preprocessor

LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO").upper()
logging.basicConfig(
    level=getattr(logging, LOG_LEVEL, logging.INFO),
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("aq_predict.api")

DEFAULT_ORIGINS = "http://localhost:5173,http://127.0.0.1:5173"
ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", DEFAULT_ORIGINS).split(",")
    if origin.strip()
]
ALLOWED_ORIGIN_REGEX = os.getenv("ALLOWED_ORIGIN_REGEX") or None

app = FastAPI(
    title="AirGuard Air Quality Prediction API",
    description="Ensemble ML inference API for classifying air quality into Good, Moderate, Poor, or Hazardous.",
    version="1.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_origin_regex=ALLOWED_ORIGIN_REGEX,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/", tags=["System"])
def home() -> dict[str, str]:
    return {
        "service": "AirGuard Air Quality Prediction API",
        "status": "running",
        "docs": "/docs",
    }


@app.get("/health", response_model=HealthResponse, tags=["System"])
def health() -> HealthResponse:
    model_loaded = getattr(predictor, "model", None) is not None
    scaler_loaded = getattr(preprocessor, "scaler", None) is not None

    if not (model_loaded and scaler_loaded):
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Inference artifacts are not loaded.",
        )

    return HealthResponse(
        status="healthy",
        model_loaded=model_loaded,
        scaler_loaded=scaler_loaded,
    )


def _run_prediction(data: PredictionModel) -> PredictionResponse:
    try:
        input_data = pd.DataFrame([data.model_dump(by_alias=True)])
        preprocessed_data = preprocessor.transform(input_data)
        result = predictor.predict_detail(preprocessed_data)
        return PredictionResponse(**result)
    except ValueError as exc:
        logger.warning("Prediction validation error: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc
    except Exception as exc:
        logger.exception("Unhandled error during air quality prediction")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An internal error occurred while generating the prediction.",
        ) from exc


@app.post("/predict", response_model=PredictionResponse, tags=["Inference"])
def predict(data: PredictionModel) -> PredictionResponse:
    return _run_prediction(data)


@app.post(
    "/predict/",
    response_model=PredictionResponse,
    include_in_schema=False,
)
def predict_trailing_slash(data: PredictionModel) -> PredictionResponse:
    return _run_prediction(data)


if __name__ == "__main__":
    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", "8000"))
    reload_enabled = os.getenv("APP_ENV", "development") == "development"
    uvicorn.run("app:app", host=host, port=port, reload=reload_enabled)
