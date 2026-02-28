# app/services/ml/customer_segmentation.py
from sklearn.cluster import MiniBatchKMeans
from sklearn.preprocessing import StandardScaler

def customer_segmentation(rfm_df, k=4, max_sample=50000, batch_size=1000):
    if len(rfm_df) > max_sample:
        rfm_sample = rfm_df.sample(n=max_sample, random_state=42)
    else:
        rfm_sample = rfm_df.copy()

    # Fill NaNs
    rfm_sample[["Recency","Frequency","Monetary"]] = rfm_sample[["Recency","Frequency","Monetary"]].fillna(0)
    rfm_df[["Recency","Frequency","Monetary"]] = rfm_df[["Recency","Frequency","Monetary"]].fillna(0)

    scaler = StandardScaler()
    scaled_sample = scaler.fit_transform(rfm_sample[["Recency","Frequency","Monetary"]])

    kmeans = MiniBatchKMeans(n_clusters=k, batch_size=batch_size, random_state=42)
    kmeans.fit(scaled_sample)

    full_scaled = scaler.transform(rfm_df[["Recency","Frequency","Monetary"]])
    rfm_df["Segment"] = kmeans.predict(full_scaled)
    
    return rfm_df, scaler, kmeans  # CHANGED: Return tuple instead of just rfm_df