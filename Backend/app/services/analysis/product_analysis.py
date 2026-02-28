from app.utils.helpers import safe_json

def product_analysis(df):
    if "Product Category" not in df.columns:
        return {}

    result = (
        df.groupby("Product Category")["Total Purchase Amount"]
        .sum()
        .sort_values(ascending=False)
        .head(5)
        .to_dict()
    )

    return safe_json(result)
