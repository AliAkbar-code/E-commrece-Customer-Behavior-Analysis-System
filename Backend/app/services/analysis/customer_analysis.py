from app.utils.helpers import safe_json

def customer_analysis(df):
    result = {
        "total_customers": df["Customer ID"].nunique(),
        "avg_spend_per_customer": df.groupby("Customer ID")["Total Purchase Amount"].sum().mean()
    }
    return safe_json(result)
