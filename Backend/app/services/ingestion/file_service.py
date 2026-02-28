import pandas as pd

def read_file(file):
    if file.filename.endswith(".csv"):
        return pd.read_csv(file.file)
    elif file.filename.endswith(".xlsx"):
        return pd.read_excel(file.file)
    else:
        raise ValueError("Only CSV or Excel files are supported")
