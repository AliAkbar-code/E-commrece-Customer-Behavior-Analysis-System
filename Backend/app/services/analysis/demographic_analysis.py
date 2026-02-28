from app.utils.helpers import safe_json

def demographic_analysis(df):
    result = {}

    if "Gender" in df.columns:
        result["gender_distribution"] = df["Gender"].value_counts().to_dict()

    if "Age" in df.columns or "Customer Age" in df.columns:
        col = "Age" if "Age" in df.columns else "Customer Age"
        result["average_age"] = df[col].mean()

    return safe_json(result)
