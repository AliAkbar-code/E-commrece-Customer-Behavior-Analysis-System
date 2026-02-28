from app.utils.helpers import safe_json

def churn_analysis(df):
    if "Churn" not in df.columns:
        return {}

    churn_rate = (df["Churn"] == 1).mean()

    return safe_json({
        "churn_rate": churn_rate
    })
