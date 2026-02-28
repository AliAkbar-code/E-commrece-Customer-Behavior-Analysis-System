# app/services/ml/rfm_features.py
import pandas as pd
from datetime import datetime

def create_rfm(df):
    snapshot_date = datetime.now()
    rfm = df.groupby("Customer ID").agg({
        "Purchase Date": lambda x: (snapshot_date - pd.to_datetime(x)).dt.days.min(),
        "Customer ID": "count",
        "Total Purchase Amount": "sum"
    }).rename(columns={
        "Purchase Date": "Recency",
        "Customer ID": "Frequency",
        "Total Purchase Amount": "Monetary"
    }).reset_index()
    return rfm
