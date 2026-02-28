def apply_column_mapping(df, mapping: dict):
    return df.rename(columns=mapping)
