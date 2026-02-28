from app.utils.helpers import safe_json

def sales_analysis(df):
    result = {
        "total_revenue": df["Total Purchase Amount"].sum(),
        "total_quantity_sold": df["Quantity"].sum(),
        "average_order_value": df["Total Purchase Amount"].mean()
    }
    return safe_json(result)
