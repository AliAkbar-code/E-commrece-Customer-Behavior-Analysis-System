from fastapi import APIRouter, HTTPException
from app.services.ingestion.dataset_store import get_dataset
from app.services.ingestion.mapping_service import apply_column_mapping
from app.services.ingestion.column_validation import validate_columns

router = APIRouter()

@router.post("/")
async def map_columns(dataset_id: str, mapping: dict):
    df = get_dataset(dataset_id)

    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    df = apply_column_mapping(df, mapping)
    validation = validate_columns(df)

    if not validation["is_valid"]:
        return {
            "status": "error",
            "missing_columns": validation["missing"]
        }

    return {
        "status": "success",
        "message": "Columns mapped successfully",
        "dataset_id": dataset_id
    }
