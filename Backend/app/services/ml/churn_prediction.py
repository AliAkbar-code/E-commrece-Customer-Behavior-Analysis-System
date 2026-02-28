import pandas as pd
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    roc_auc_score
)
import os

# Suppress TensorFlow warnings
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

# ===============================
# MAIN CHURN TRAINING FUNCTION
# ===============================
def train_churn_model(df, save_model=False, model_path="churn_model.h5", scaler_path="scaler.pkl"):
    df = df.copy()

    # 1️⃣ BASIC CLEANING
    df["Purchase Date"] = pd.to_datetime(df["Purchase Date"], errors="coerce")
    df["Returns"] = df["Returns"].fillna(0)
    df["Quantity"] = df["Quantity"].fillna(1)
    df["Total Purchase Amount"] = df["Total Purchase Amount"].fillna(0)
    df["Churn"] = df["Churn"].fillna(0).astype(int)

    print(f"Original rows: {len(df)}")
    print(f"Churn distribution in original data:\n{df['Churn'].value_counts()}")

    # 2️⃣ TRANSACTION → CUSTOMER LEVEL
    cust_df = df.groupby("Customer ID").agg({
        "Purchase Date": "max",
        "Total Purchase Amount": "sum",
        "Quantity": "sum",
        "Returns": "sum",
        "Age": "first",
        "Gender": "first",
        "Payment Method": lambda x: x.mode()[0] if not x.mode().empty else "Unknown",
        "Churn": "max"
    }).reset_index()

    print(f"\nUnique customers: {len(cust_df)}")
    print(f"Churn distribution at customer level:\n{cust_df['Churn'].value_counts()}")

    # 3️⃣ CALCULATE RECENCY
    last_date = cust_df["Purchase Date"].max()
    cust_df["Recency"] = (last_date - cust_df["Purchase Date"]).dt.days

    # 4️⃣ FEATURE ENGINEERING
    cust_df["Avg_Order_Value"] = (
        cust_df["Total Purchase Amount"] / (cust_df["Quantity"] + 1)
    )
    cust_df["Return_Rate"] = (
        cust_df["Returns"] / (cust_df["Quantity"] + 1)
    )
    cust_df["Purchase_Frequency"] = cust_df["Quantity"]

    # 5️⃣ ENCODE CATEGORICAL DATA
    le_gender = LabelEncoder()
    le_payment = LabelEncoder()

    cust_df["Gender"] = cust_df["Gender"].fillna("Unknown")
    cust_df["Payment Method"] = cust_df["Payment Method"].fillna("Unknown")

    cust_df["Gender_Encoded"] = le_gender.fit_transform(cust_df["Gender"])
    cust_df["Payment_Encoded"] = le_payment.fit_transform(cust_df["Payment Method"])

    # 6️⃣ MODEL FEATURES
    features = [
        "Purchase_Frequency",
        "Total Purchase Amount",
        "Avg_Order_Value",
        "Return_Rate",
        "Age",
        "Gender_Encoded",
        "Payment_Encoded"
    ]

    # Check for missing values
    print(f"\nMissing values in features:")
    print(cust_df[features].isna().sum())

    X = cust_df[features].copy()
    y = cust_df["Churn"].copy()

    # Safety check
    if y.nunique() < 2:
        return {"error": "Not enough churn variation in data"}

    # 7️⃣ TRAIN / TEST SPLIT
    X_train, X_test, y_train, y_test = train_test_split(
        X, y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    # 🆕 FEATURE SCALING (Important for Neural Networks!)
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    X_scaled = scaler.transform(X)

    # 8️⃣ BUILD TENSORFLOW MODEL
    # Calculate class weights for imbalanced data
    total_samples = len(y_train)
    n_class_0 = (y_train == 0).sum()
    n_class_1 = (y_train == 1).sum()
    
    weight_for_0 = (1 / n_class_0) * (total_samples / 2.0)
    weight_for_1 = (1 / n_class_1) * (total_samples / 2.0)
    class_weight = {0: weight_for_0, 1: weight_for_1}

    # Build Neural Network
    model = keras.Sequential([
        layers.Input(shape=(len(features),)),
        layers.Dense(64, activation='relu'),
        layers.BatchNormalization(),
        layers.Dropout(0.3),
        layers.Dense(32, activation='relu'),
        layers.BatchNormalization(),
        layers.Dropout(0.2),
        layers.Dense(16, activation='relu'),
        layers.Dropout(0.1),
        layers.Dense(1, activation='sigmoid')
    ])

    # Compile model
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=0.001),
        loss='binary_crossentropy',
        metrics=['accuracy', keras.metrics.AUC(name='auc')]
    )

    # Print model architecture
    print("\n" + "="*50)
    print("MODEL ARCHITECTURE")
    print("="*50)
    model.summary()
    print("="*50 + "\n")

    # Train model with early stopping
    early_stopping = keras.callbacks.EarlyStopping(
        monitor='val_loss',
        patience=10,
        restore_best_weights=True
    )

    history = model.fit(
        X_train_scaled, y_train,
        validation_split=0.2,
        epochs=100,
        batch_size=32,
        class_weight=class_weight,
        callbacks=[early_stopping],
        verbose=1
    )

    # 9️⃣ EVALUATION
    y_pred_prob = model.predict(X_test_scaled, verbose=0).flatten()
    y_pred = (y_pred_prob > 0.5).astype(int)

    accuracy = accuracy_score(y_test, y_pred)
    auc = roc_auc_score(y_test, y_pred_prob)

    # 🔟 FULL DATA PREDICTION
    probabilities = model.predict(X_scaled, verbose=0).flatten()
    predictions = (probabilities > 0.5).astype(int)
    
    print(f"\nPredictions made: {len(predictions)}")
    print(f"Prediction distribution:\n{pd.Series(predictions).value_counts()}")
    
    cust_df["Churn_Prediction"] = predictions
    cust_df["Churn_Probability"] = probabilities

    high_risk = int(predictions.sum())
    low_risk = int(len(predictions) - high_risk)
    
    print(f"\nHigh risk count: {high_risk}")
    print(f"Low risk count: {low_risk}")

    # 🆕 SAVE MODEL IF REQUESTED
    if save_model:
        model.save(model_path)
        import pickle
        with open(scaler_path, 'wb') as f:
            pickle.dump(scaler, f)
        print(f"\n✅ Model saved to {model_path}")
        print(f"✅ Scaler saved to {scaler_path}")

    # 1️⃣1️⃣ RETURN RESULTS (JSON-serializable only!)
    return {
        "accuracy": round(accuracy * 100, 2),
        "roc_auc": round(auc, 3),
        "high_risk_customers": high_risk,
        "low_risk_customers": low_risk,
        "total_customers": len(cust_df),
        "churn_rate": round((y.sum() / len(y)) * 100, 2),
        "confusion_matrix": confusion_matrix(y_test, y_pred).tolist(),
        "classification_report": classification_report(
            y_test, y_pred, output_dict=True
        ),
        "training_history": {
            "loss": [float(x) for x in history.history['loss']],
            "accuracy": [float(x) for x in history.history['accuracy']],
            "val_loss": [float(x) for x in history.history['val_loss']],
            "val_accuracy": [float(x) for x in history.history['val_accuracy']],
            "epochs_trained": len(history.history['loss'])
        },
        "top_10_high_risk": cust_df.sort_values(
            "Churn_Probability", ascending=False
        )[[
            "Customer ID",
            "Churn_Probability",
            "Churn_Prediction",
            "Churn"
        ]].head(10).to_dict(orient="records")
        # ❌ REMOVED: "model": model, "scaler": scaler
        # These objects can't be serialized to JSON
    }


# ===============================
# LOAD SAVED MODEL FOR PREDICTIONS
# ===============================
def load_model_and_predict(df, model_path="churn_model.h5", scaler_path="scaler.pkl"):
    """
    Load a saved model and make predictions on new data
    """
    import pickle
    
    # Load model and scaler
    model = keras.models.load_model(model_path)
    with open(scaler_path, 'rb') as f:
        scaler = pickle.load(f)
    
    # Prepare features (same as training)
    # ... feature engineering code here ...
    
    # Make predictions
    X_scaled = scaler.transform(X)
    probabilities = model.predict(X_scaled, verbose=0).flatten()
    predictions = (probabilities > 0.5).astype(int)
    
    return predictions, probabilities


# ===============================
# EXAMPLE USAGE
# ===============================
if __name__ == "__main__":
    # Example: Load your data
    # df = pd.read_csv("your_churn_data.csv")
    # results = train_churn_model(df, save_model=True)
    # print(f"\nModel Accuracy: {results['accuracy']}%")
    # print(f"ROC-AUC Score: {results['roc_auc']}")
    pass
 

#  uvicorn app.main:app --reload