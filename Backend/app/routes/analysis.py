from fastapi import APIRouter, HTTPException
from app.services.ingestion.dataset_store import get_dataset

from app.services.analysis.customer_analysis import customer_analysis
from app.services.analysis.sales_analysis import sales_analysis
from app.services.analysis.product_analysis import product_analysis as product_analysis_service
from app.services.analysis.payment_analysis import payment_analysis
from app.services.analysis.demographic_analysis import demographic_analysis
from app.services.analysis.churn_analysis import churn_analysis

from app.utils.helpers import safe_json

router = APIRouter()

# ----------------------------
# Helper: fetch dataset safely
# ----------------------------
def fetch_dataset_or_404(dataset_id: str):
    df = get_dataset(dataset_id)
    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")
    return df


# ----------------------------
# BASIC SUMMARY
# ----------------------------
@router.get("/basic_summary")
def basic_summary(dataset_id: str):
    df = fetch_dataset_or_404(dataset_id)

    customer_data = customer_analysis(df)
    sales_data = sales_analysis(df)

    return safe_json({
        "total_customers": customer_data.get("total_customers", 0),
        "total_orders": sales_data.get("total_orders", 0),
        "total_revenue": sales_data.get("total_revenue", 0),
    })


# ----------------------------
# PRODUCT SUMMARY
# ----------------------------
@router.get("/product_summary")
def product_summary(dataset_id: str):
    df = fetch_dataset_or_404(dataset_id)

    result = product_analysis_service(df)  # dict: product → revenue
    total_revenue = sum(result.values()) if result else 0

    top_products = [
        {"product_name": k, "total_sales": v}
        for k, v in result.items()
    ]

    return safe_json({
        "top_products": top_products,
        "total_revenue": total_revenue,
        "total_products": len(top_products)
    })


# ----------------------------
# CUSTOMER BEHAVIOR
# ----------------------------
@router.get("/customer_behavior")
def customer_behavior(dataset_id: str):
    df = fetch_dataset_or_404(dataset_id)
    return safe_json(customer_analysis(df))


# ----------------------------
# RFM ANALYSIS
# ----------------------------
@router.get("/rfm")
def rfm(dataset_id: str):
    df = fetch_dataset_or_404(dataset_id)

    from app.services.rfm.rfm_analysis import rfm_analysis
    return safe_json(rfm_analysis(df))


# ----------------------------
# REVENUE TRENDS
# ----------------------------
@router.get("/revenue_trends")
def revenue_trends(dataset_id: str):
    df = fetch_dataset_or_404(dataset_id)
    return safe_json(sales_analysis(df))


# ----------------------------
# PAYMENT ANALYSIS
# ----------------------------
@router.get("/demographics")
def demographics(dataset_id: str):
    df = fetch_dataset_or_404(dataset_id)
    return demographic_analysis(df)


# ----------------------------
# PAYMENT ANALYSIS
# ----------------------------
@router.get("/payment_analysis")
def payment(dataset_id: str):
    df = fetch_dataset_or_404(dataset_id)
    return payment_analysis(df)

# ----------------------------
# CHURN ANALYSIS ✅ (NEW)
# ----------------------------
@router.get("/churn")
def churn(dataset_id: str):
    df = fetch_dataset_or_404(dataset_id)
    return safe_json(churn_analysis(df))
