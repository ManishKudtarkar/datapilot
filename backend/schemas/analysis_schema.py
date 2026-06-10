from pydantic import BaseModel


class AnalysisResponse(
    BaseModel
):
    rows: int
    columns: int
    missing_values: int
    duplicates: int