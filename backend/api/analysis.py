from pathlib import Path

from fastapi import APIRouter, HTTPException

from agents.schema_agent import SchemaAgent

router = APIRouter(
    prefix="/analysis",
    tags=["Analysis"]
)

UPLOAD_DIR = Path("uploads")


@router.get("/{dataset_id}")
def analyze_dataset(dataset_id: str):

    files = list(UPLOAD_DIR.glob(f"{dataset_id}.*"))

    if not files:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    dataset_file = files[0]

    schema_agent = SchemaAgent()

    result = schema_agent.analyze(str(dataset_file))

    return result
