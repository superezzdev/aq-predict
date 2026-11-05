# 🍃 Full Stack Air Quality Prediction Web Application

This repository contains a comprehensive full-stack web application designed to predict air quality based on various environmental and meteorological features. The application leverages **FastAPI** as a high-performance backend for handling machine learning model inferences and utilizes **React (Vite)** to deliver a sleek, responsive, and engaging user interface. The core model employs a Weighted Voting Classifier for robust prediction accuracy.

---

# 📌 Problem Statement

Air pollution is a critical global health issue, contributing to respiratory diseases and environmental degradation. Accurate and timely monitoring is essential for public safety and urban planning. However, air quality dynamics are highly complex, influenced by non-linear interactions between meteorological conditions (temperature, humidity), pollutants (PM2.5, NO2), and other environmental factors.

This project aims to:
- **Develop a robust machine learning classifier** capable of predicting Air Quality Indices (Good, Moderate, Poor, Hazardous) based on environmental and meteorological data.
- **Democratize access to air quality insights** by deploying the model into a user-friendly web application.
- **Optimize prediction reliability** by evaluating models using **Accuracy** and **Weighted F1-Score** to handle potential class imbalances across different air quality levels.

---

## 🧠 Features

- Real-Time Prediction: Users can input environmental and meteorological data to receive instant air quality predictions.
- User-Friendly Interface and Responsive Design: A clean and intuitive web interface.
- Responsive Design: Built with Tailwind CSS for a modern and responsive user experience.
- RESTful API: Backend built with FastAPI for efficient handling of prediction requests.

---

## 📊 Features (Dataset)

The dataset contains the following features:

| Feature Name                   | Description                                         | Type         |
|-------------------------------|-----------------------------------------------------|--------------|
| `ID`                          | Unique identifier for each record                   | Numeric      |
| `Temperature`                 | Ambient temperature in Celsius                      | Numeric      |
| `Humidity`                    | Relative humidity percentage                        | Numeric      |
| `PM2.5`                        | Concentration of particulate matter 2.5 micrometers | Numeric      |
| `PM10`                         | Concentration of particulate matter 10 micrometers  | Numeric      |
| `NO2`                          | Nitrogen dioxide concentration                      | Numeric      |
| `SO2`                          | Sulfur dioxide concentration                        | Numeric      |
| `CO`                           | Carbon monoxide concentration                       | Numeric      |
| `Proximity_to_Industrial_Area` | Distance to nearest industrial area in km          | Numeric      |
| `Population_Density`          | Number of people per square kilometer               | Numeric      |
| `Air_Quality`                 | Target variable indicating air quality            | Categorical   |

---

## 🛠️ Tech Stack

### Backend:
- **Language:** Python
- **Framework:** FastAPI
- **ASGI Server:** Uvicorn
- **Validation:** Pydantic

### Frontend:
- **Framework:** React.js (vite)
- **Styling:** Tailwind CSS v3
- **Runtime:** Node.js v22+ & npm

### Data Science & ML:
- **Data Handling:** Pandas
- **Numerical Computing:** NumPy & SciPy
- **Data Visualization:** Matplotlib & Seaborn
- **Machine Learning Algorithms:** XGBoost, LightGBM, CatBoost, scikit-learn
- **Deep Learning Framework:** PyTorch
- **Hyperparameter Optimization:** Optuna

### DevOps & Experiments:
- **Containerization:** Docker & Docker Desktop
- **Experimentation:** Jupyter Notebooks

---

## 📁 Project Structure

```bash
aq-predict/
│
├── backend/
│   ├── artifacts/          # Trained ML models and preprocessors
│   ├── schemas/
│   │   └── schema.py         # Pydantic models for validation
│   ├── services/             # Pipelines and prediction logic
│   │   ├── __init__.py
│   │   ├── predictor.py      # Logic to load model and predict
│   │   └── preprocessing.py  # Logic to clean and prepare user input
│   ├── Dockerfile             # Docker configuration for backend
│   ├── requirements.txt      # Backend Python dependencies
│   └── app.py               # Main FastAPI application entry point
│
