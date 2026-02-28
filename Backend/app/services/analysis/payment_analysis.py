from app.utils.helpers import safe_json

def payment_analysis(df):
    if "Payment Method" not in df.columns:
        return {}

    return safe_json(df["Payment Method"].value_counts().to_dict())
