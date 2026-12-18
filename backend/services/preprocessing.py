import os
import pickle
from typing import Sequence

import pandas as pd

SCALER_PATH = os.path.join(os.path.dirname(__file__), "../artifacts/scaler.pkl")

FEATURE_COLUMNS: tuple[str, ...] = (
    "temperature",
    "humidity",
    "pm2.5",
    "pm10",
    "no2",
    "so2",
    "co",
    "proximity_to_industrial_areas",
    "population_density",
)


class PreprocessingService:
    """Loads the fitted scaler once and transforms incoming feature frames."""

    def __init__(self, scaler_path: str = SCALER_PATH) -> None:
        with open(scaler_path, "rb") as f:
            self.scaler = pickle.load(f)

        expected: Sequence[str] = getattr(
            self.scaler, "feature_names_in_", FEATURE_COLUMNS
        )
        self.feature_columns: list[str] = list(expected)

    def transform(self, df: pd.DataFrame) -> pd.DataFrame:
        """Return a scaled copy of the DataFrame with canonical column ordering."""
        missing = [col for col in self.feature_columns if col not in df.columns]
        if missing:
            raise ValueError(f"Missing required feature columns: {missing}")

        ordered = df.loc[:, self.feature_columns].copy()
        ordered[self.feature_columns] = self.scaler.transform(ordered)
        return ordered


preprocessor = PreprocessingService()


def preprocess_data(df: pd.DataFrame) -> pd.DataFrame:
    """Transform input feature DataFrame using the preloaded scaler."""
    return preprocessor.transform(df)
