# app/routes/ml.py
from fastapi import APIRouter, Query
import pandas as pd
from app.services.ingestion.dataset_store import get_dataset
from app.services.ml.rfm_features import create_rfm
from app.services.ml.customer_segmentation import customer_segmentation
from app.services.ml.churn_prediction import train_churn_model
from app.services.ml.product_prediction import train_product_demand
from app.services.ml.clv_model import train_clv_model

router = APIRouter()

# --- Customer Segmentation ---
# app/routes/ml.py
@router.get("/customer-segmentation")
def customer_segments(dataset_id: str = Query(...)):
    df = get_dataset(dataset_id)
    if df is None:
        return {"error": "Dataset not found"}

    rfm = create_rfm(df)
    
    # Create RFM scores (1-4 scale)
    rfm['R_Score'] = pd.qcut(rfm['Recency'], q=4, labels=[4, 3, 2, 1], duplicates='drop')  # Lower recency = higher score
    rfm['F_Score'] = pd.qcut(rfm['Frequency'].rank(method='first'), q=4, labels=[1, 2, 3, 4], duplicates='drop')
    rfm['M_Score'] = pd.qcut(rfm['Monetary'].rank(method='first'), q=4, labels=[1, 2, 3, 4], duplicates='drop')
    
    # Convert to numeric
    rfm['R_Score'] = rfm['R_Score'].astype(int)
    rfm['F_Score'] = rfm['F_Score'].astype(int)
    rfm['M_Score'] = rfm['M_Score'].astype(int)
    
    # Calculate RFM Score (simple average or weighted)
    rfm['RFM_Score'] = (rfm['R_Score'] + rfm['F_Score'] + rfm['M_Score']) / 3
    
    # Segment based on RFM Score
    def segment_customer(score):
        if score >= 3.5:
            return "Top Value"
        elif score >= 2.5:
            return "High Value"
        elif score >= 1.5:
            return "Medium Value"
        else:
            return "Low Value"
    
    rfm['Segment'] = rfm['RFM_Score'].apply(segment_customer)
    
    # Keep only necessary columns
    result = rfm[['Customer ID', 'Recency', 'Frequency', 'Monetary', 'Segment']]
    
    return result.to_dict(orient="records")

# --- Churn Prediction ---
@router.get("/train-churn")
def churn_model(dataset_id: str = Query(...)):
    df = get_dataset(dataset_id)
    if df is None:
        return {"error": "Dataset not found"}

    result = train_churn_model(df)  # returns dict with accuracy + high/low risk
    return result

# --- Product Demand ---
# app/routes/ml.py
@router.get("/train-product-demand")
def product_demand(dataset_id: str = Query(...)):
    df = get_dataset(dataset_id)
    if df is None:
        return {"error": "Dataset not found"}

    # This must return a list of dicts
    top_products = train_product_demand(df)
    
    if len(top_products) == 0:
        return {"error": "No product data available"}

    return top_products


# --- CLV Model ---
@router.get("/train-clv")
def clv_model(dataset_id: str = Query(...)):
    df = get_dataset(dataset_id)
    if df is None:
        return {"error": "Dataset not found"}

    rfm = create_rfm(df)
    result, _ = train_clv_model(rfm)
    # Sort top 10 customers by CLV
    top10 = result.sort_values("CLV", ascending=False).head(10)
    return top10.to_dict(orient="records")
