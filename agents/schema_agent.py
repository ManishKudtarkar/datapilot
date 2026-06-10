from pathlib import Path
import pandas as pd


class SchemaAgent:
    def __init__(self):
        pass

    def analyze(self, file_path: str) -> dict:

        file_path = Path(file_path)

        if file_path.suffix == ".csv":
            df = pd.read_csv(file_path)

        elif file_path.suffix in [".xlsx", ".xls"]:
            df = pd.read_excel(file_path)

        else:
            raise ValueError("Unsupported file format")

        numeric_columns = (
            df.select_dtypes(include=["number"])
            .columns
            .tolist()
        )

        categorical_columns = (
            df.select_dtypes(include=["object"])
            .columns
            .tolist()
        )

        datetime_columns = (
            df.select_dtypes(include=["datetime"])
            .columns
            .tolist()
        )

        return {
            "rows": len(df),
            "columns": len(df.columns),
            "column_names": df.columns.tolist(),
            "numeric_columns": numeric_columns,
            "categorical_columns": categorical_columns,
            "datetime_columns": datetime_columns,
            "missing_values": int(df.isna().sum().sum()),
            "duplicates": int(df.duplicated().sum()),
        }