from pathlib import Path
import shutil
import uuid

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException
)

router = APIRouter(
    prefix="/upload",
    tags=["Upload"]
)

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {
    ".csv",
    ".xlsx",
    ".xls"
}


@router.post("/")
async def upload_dataset(
    file: UploadFile = File(...)
):

    extension = Path(file.filename).suffix

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type"
        )

    dataset_id = str(uuid.uuid4())

    saved_file = (
        UPLOAD_DIR /
        f"{dataset_id}{extension}"
    )

    with open(saved_file, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    return {
        "dataset_id": dataset_id,
        "filename": saved_file.name
    }