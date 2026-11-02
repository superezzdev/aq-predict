from fastapi import FastAPI, HTTPException
import uvicorn
from services.preprocessing import preprocess_data
from services.predictor import predictor
import pandas as pd
import numpy as np
from schemas.schema import PredictionModel, PredictionResponse

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Welcome to the Air Quality Prediction API!"}

@app.post("/predict/", response_model=PredictionResponse)
def predict(data: PredictionModel):
    try:
        input_data = pd.DataFrame([data.dict(by_alias=True)])
        preprocessed_data = preprocess_data(input_data)
        prediction = predictor.predict(preprocessed_data)[0]
        probabilities = predictor.predict_proba(preprocessed_data)[0]
        quality_mapping = {0: 'Good', 1: 'Moderate', 2: 'Poor', 3: 'Hazardous'}
        predicted_quality = quality_mapping.get(prediction)
        return {
            'prediction': predicted_quality,
            'probabilities': float(np.max(probabilities))
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
