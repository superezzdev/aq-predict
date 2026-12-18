import os
import pickle

import numpy as np
import pandas as pd

MODEL_PATH = os.path.join(os.path.dirname(__file__), "../artifacts/best_model.pkl")

QUALITY_CLASSES: tuple[str, ...] = ("Good", "Moderate", "Poor", "Hazardous")
QUALITY_MAPPING: dict[int, str] = {
    idx: label for idx, label in enumerate(QUALITY_CLASSES)
}


def classify_confidence(probability: float) -> str:
    """Map peak class probability to a human-readable confidence tier."""
    if probability >= 0.85:
        return "High"
    if probability >= 0.60:
        return "Moderate"
    return "Low"


class AirQualityPredictor:
    """Loads the serialized ensemble classifier and serves air quality predictions."""

    def __init__(self, model_path: str = MODEL_PATH) -> None:
        with open(model_path, "rb") as f:
            self.model = pickle.load(f)

    def predict(self, X: pd.DataFrame) -> np.ndarray:
        return self.model.predict(X)

    def predict_proba(self, X: pd.DataFrame) -> np.ndarray:
        return self.model.predict_proba(X)

    def predict_detail(self, X: pd.DataFrame) -> dict:
        """Return predicted label, peak probability, confidence tier, and per-class scores."""
        raw_pred = int(self.predict(X)[0])
        if raw_pred not in QUALITY_MAPPING:
            raise ValueError(f"Unexpected class index from model: {raw_pred}")

        probs = self.predict_proba(X)[0]
        model_classes = getattr(self.model, "classes_", range(len(probs)))
        class_probabilities: dict[str, float] = {}
        for cls_idx, prob in zip(model_classes, probs):
            label = QUALITY_MAPPING.get(int(cls_idx), str(cls_idx))
            class_probabilities[label] = round(float(prob), 6)

        # Ensure deterministic ordering across all canonical classes
        ordered_probs = {
            label: class_probabilities.get(label, 0.0) for label in QUALITY_CLASSES
        }
        peak_prob = float(np.max(probs))

        return {
            "prediction": QUALITY_MAPPING[raw_pred],
            "probabilities": round(peak_prob, 6),
            "confidence_level": classify_confidence(peak_prob),
            "class_probabilities": ordered_probs,
        }


predictor = AirQualityPredictor()
