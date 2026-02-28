# app/services/ml/product_prediction.py
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import LabelEncoder

def train_product_demand(df):
    """
    Predict product demand using Linear Regression
    Returns top 5 products with predicted demand
    """
    df = df.copy()
    
    # Encode product category
    if "Product Category" in df.columns:
        df["Product Category Encoded"] = LabelEncoder().fit_transform(df["Product Category"])
    else:
        df["Product Category"] = "Unknown"
        df["Product Category Encoded"] = 0

    # Extract month
    df["Month"] = pd.to_datetime(df["Purchase Date"], errors="coerce").dt.month.fillna(1)

    features = ["Product Category Encoded", "Product Price", "Month"]
    X = df[features]
    y = df["Quantity"]

    model = LinearRegression()
    model.fit(X, y)

    # Predict demand
    df["Predicted_Demand"] = model.predict(X)

    # Aggregate by category
    top_products = (
        df.groupby("Product Category")[["Predicted_Demand"]]
        .sum()
        .sort_values(by="Predicted_Demand", ascending=False)
        .head(5)
        .reset_index()
    )
    top_products["Predicted_Demand"] = top_products["Predicted_Demand"].round(2)

    return top_products.to_dict(orient="records")
