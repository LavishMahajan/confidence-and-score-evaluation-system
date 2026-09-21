import joblib
import pandas as pd
import os

# --- 1. Path Setup (Prevents FileNotFoundError) ---
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Point to your new domain-based pkl files
# Note: Ensure these names match what you saved in main.py/train_models.py
CONF_MODEL_PATH = os.path.join(BASE_DIR, "domain_confidence_model.pkl")
STREAM_MODEL_PATH = os.path.join(BASE_DIR, "domain_stream_model.pkl")
ENCODER_PATH = os.path.join(BASE_DIR, "domain_label_encoder.pkl")

# --- 2. Load New Models ---
conf_model = joblib.load(CONF_MODEL_PATH)
stream_model = joblib.load(STREAM_MODEL_PATH)
label_encoder = joblib.load(ENCODER_PATH)

# --- 3. New Student Input (DOMAIN AVERAGES) ---
# Instead of math/physics, we use the averages of those domains
student_data = {
    "stem_avg": 88.5,       # (Math 90 + Physics 87) / 2
    "commerce_avg": 45.0,   # Lower interest/performance in commerce
    "humanities_avg": 70.0, # Moderate history/english
    "creative_avg": 30.0    # Lower arts score
}

# Create initial DataFrame
df = pd.DataFrame([student_data])

# --- 4. Stage 1: Predict Confidence ---
# The regressor expects: [stem_avg, commerce_avg, humanities_avg, creative_avg]
predicted_confidence = conf_model.predict(df)[0]

# --- 5. Stage 2: Predict Stream ---
# Add the predicted confidence as the 5th feature
df["predicted_confidence"] = predicted_confidence

# The classifier now sees 5 features total
stream_label = stream_model.predict(df)[0]
stream = label_encoder.inverse_transform([stream_label])[0]

# --- 6. Results ---
print("-" * 30)
print("DOMAIN-BASED PREDICTION")
print("-" * 30)
print(f"STEM Score:       {student_data['stem_avg']}")
print(f"Humanities Score: {student_data['humanities_avg']}")
print("-" * 30)
print(f"Predicted Confidence Score: {round(predicted_confidence, 2)}%")
print(f"Recommended Stream:         {stream}")
print("-" * 30)