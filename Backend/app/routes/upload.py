from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.ingestion.file_service import read_file
from app.services.ingestion.column_validation import validate_columns
from app.services.ingestion.dataset_store import save_dataset

router = APIRouter()

@router.post("/")
async def upload_dataset(file: UploadFile = File(...)):
    try:
        df = read_file(file)
        validation = validate_columns(df)
        dataset_id = save_dataset(df)

        if not validation["is_valid"]:
            return {
                "status": "mapping_required",
                "message": "Mandatory columns are missing",
                "dataset_id": dataset_id,
                "missing_columns": validation["missing"],
                "available_columns": validation["available"]
            }

        return {
            "status": "success",
            "dataset_id": dataset_id,
            "message": "Dataset uploaded successfully"
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
