from sklearn.linear_model import LinearRegression

def train_clv_model(rfm_df):
    X = rfm_df[["Frequency", "Monetary"]].fillna(0)
    y = rfm_df["Frequency"].fillna(0) * rfm_df["Monetary"].fillna(0)

    model = LinearRegression()
    model.fit(X, y)

    rfm_df["CLV"] = model.predict(X)
    return rfm_df, model
