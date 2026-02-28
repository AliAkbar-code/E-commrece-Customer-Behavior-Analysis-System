import pandas as pd

def rfm_analysis(df):
    if "Purchase Date" not in df.columns:
        return {}
    
    # Create a copy to avoid modifying the original dataframe
    df_copy = df.copy()
    
    # Convert to datetime and normalize to remove time component
    df_copy["Purchase Date"] = pd.to_datetime(df_copy["Purchase Date"], errors='coerce')
    
    # Remove any null dates
    df_copy = df_copy.dropna(subset=["Purchase Date"])
    
    if df_copy.empty:
        return {}
    
    # Normalize to date only (remove time)
    df_copy["Purchase Date"] = df_copy["Purchase Date"].dt.normalize()
    
    # Set snapshot date - add 1 day to avoid 0 recency
    snapshot_date = df_copy["Purchase Date"].max() + pd.Timedelta(days=1)
    
    # RFM calculation
    rfm = df_copy.groupby("Customer ID").agg({
        "Purchase Date": lambda x: (snapshot_date - x.max()).days,
        "Customer ID": "count",
        "Total Purchase Amount": "sum"
    })
    rfm.columns = ["Recency", "Frequency", "Monetary"]
    
    # Reset index to make Customer ID a column
    rfm = rfm.reset_index()
    
    # Sort by Customer ID to get natural ordering, not by recency
    rfm = rfm.sort_values(by="Customer ID")
    
    # Pick every 11th unique customer (this will give diverse recency values)
    sampled_rfm = rfm.iloc[::11].head(100)
    
    # Now sort the sampled results by Recency for display
    sampled_rfm = sampled_rfm.sort_values(by="Recency")
    
    return sampled_rfm.to_dict(orient="records")