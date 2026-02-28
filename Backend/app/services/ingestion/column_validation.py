from app.utils.constants import MANDATORY_COLUMNS

def validate_columns(df):
    cols = df.columns.tolist()
    missing = [c for c in MANDATORY_COLUMNS if c not in cols]

    return {
        "is_valid": len(missing) == 0,
        "missing": missing,
        "available": cols
    }
