# import pandas as pd
# from sklearn.model_selection import train_test_split
# from sklearn.preprocessing import LabelEncoder
# from sklearn.metrics import mean_absolute_error, accuracy_score
# from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
# import joblib

# # ---------------------------------------------------
# # LOAD DATA
# # ---------------------------------------------------

# df = pd.read_csv("student_scores_stream_dataset.csv")

# # Base input features (ONLY independent variables)
# base_features = [
#     "math", "physics", "chemistry", "biology",
#     "english", "history", "avg_score", "science_avg"
# ]

# # ===================================================
# # STAGE 1: CONFIDENCE PREDICTION (REGRESSION)
# # ===================================================

# X_conf = df[base_features]
# y_conf = df["confidence"]

# X_train, X_test, y_train, y_test = train_test_split(
#     X_conf, y_conf, test_size=0.2, random_state=42
# )

# conf_model = RandomForestRegressor(
#     n_estimators=150,
#     max_depth=8,
#     random_state=42
# )

# conf_model.fit(X_train, y_train)

# # Evaluate confidence model
# conf_preds = conf_model.predict(X_test)
# mae = mean_absolute_error(y_test, conf_preds)

# print(f"Confidence Model MAE: {round(mae, 2)}")

# # Save confidence model
# joblib.dump(conf_model, "confidence_model.pkl")

# # ---------------------------------------------------
# # GENERATE PREDICTED CONFIDENCE FOR ALL RECORDS
# # ---------------------------------------------------

# df["predicted_confidence"] = conf_model.predict(df[base_features])

# # ===================================================
# # STAGE 2: STREAM PREDICTION (CLASSIFICATION)
# # ===================================================

# # Encode stream labels
# le = LabelEncoder()
# df["stream_label"] = le.fit_transform(df["stream"])

# # Features for stream model (USE predicted confidence)
# stream_features = base_features + ["predicted_confidence"]

# X_stream = df[stream_features]
# y_stream = df["stream_label"]

# X_train, X_test, y_train, y_test = train_test_split(
#     X_stream, y_stream, test_size=0.2, random_state=42
# )

# stream_model = RandomForestClassifier(
#     n_estimators=200,
#     max_depth=10,
#     random_state=42
# )

# stream_model.fit(X_train, y_train)

# # Evaluate stream model
# stream_preds = stream_model.predict(X_test)
# accuracy = accuracy_score(y_test, stream_preds)

# print(f"Stream Prediction Accuracy: {round(accuracy * 100, 2)}%")

# # Save stream model and encoder
# joblib.dump(stream_model, "stream_model.pkl")
# joblib.dump(le, "stream_label_encoder.pkl")

# print("Models trained and saved successfully.")









import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_absolute_error, accuracy_score
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
import joblib

# ---------------------------------------------------
# 1. LOAD DOMAIN DATA
# ---------------------------------------------------
# Ensure you have run the generation script to create this file
df = pd.read_csv("student_domains_dataset.csv")

# New features based on academic domains
domain_features = [
    "stem_avg", 
    "commerce_avg", 
    "humanities_avg", 
    "creative_avg"
]

# ===================================================
# 2. STAGE 1: CONFIDENCE PREDICTION (REGRESSION)
# ===================================================

X_conf = df[domain_features]
y_conf = df["confidence"]

X_train_c, X_test_c, y_train_c, y_test_c = train_test_split(
    X_conf, y_conf, test_size=0.2, random_state=42
)

# Using Regressor to predict the percentage of confidence
conf_model = RandomForestRegressor(
    n_estimators=150,
    max_depth=10,
    random_state=42
)

conf_model.fit(X_train_c, y_train_c)

# Evaluate
conf_preds = conf_model.predict(X_test_c)
mae = mean_absolute_error(y_test_c, conf_preds)
print(f"✅ Domain Confidence Model MAE: {round(mae, 2)}")

# Save the domain-based confidence model
joblib.dump(conf_model, "domain_confidence_model.pkl")

# ---------------------------------------------------
# 3. GENERATE SYNTHETIC CONFIDENCE FOR CLASSIFIER
# ---------------------------------------------------
# We feed the confidence back into the dataframe to train the stream classifier
df["predicted_confidence"] = conf_model.predict(df[domain_features])

# ===================================================
# 4. STAGE 2: STREAM PREDICTION (CLASSIFICATION)
# ===================================================

# Encode stream labels (Science, Commerce, Humanities, Arts)
le = LabelEncoder()
df["stream_label"] = le.fit_transform(df["stream"])

# Features for stream model include domain scores + the confidence score
stream_features = domain_features + ["predicted_confidence"]

X_stream = df[stream_features]
y_stream = df["stream_label"]

X_train_s, X_test_s, y_train_s, y_test_s = train_test_split(
    X_stream, y_stream, test_size=0.2, random_state=42
)

stream_model = RandomForestClassifier(
    n_estimators=200,
    max_depth=12,
    random_state=42
)

stream_model.fit(X_train_s, y_train_s)

# Evaluate
stream_preds = stream_model.predict(X_test_s)
accuracy = accuracy_score(y_test_s, stream_preds)
print(f"🚀 Domain Stream Prediction Accuracy: {round(accuracy * 100, 2)}%")

# Save stream model and the new encoder
joblib.dump(stream_model, "domain_stream_model.pkl")
joblib.dump(le, "domain_label_encoder.pkl")

print("\n✨ Domain-based models trained and saved successfully.")




# (venv) PS E:\mp\ml> python train_models.py
# ✅ Domain Confidence Model MAE: 5.58
# 🚀 Domain Stream Prediction Accuracy: 87.75%

# ✨ Domain-based models trained and saved successfully.