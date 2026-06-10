from pathlib import Path

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

from backend.services.report_service import ReportService

router = APIRouter(
    prefix="/report",
    tags=["Report"]
)

REPORT_DIR = Path("reports/generated")
REPORT_DIR.mkdir(parents=True, exist_ok=True)


@router.post("/generate/{dataset_id}")
def generate_report(dataset_id: str):
    """Run the full pipeline and generate a PDF report for the dataset."""

    report_filename = ReportService.generate_report(dataset_id)

    if not report_filename:
        raise HTTPException(
            status_code=404,
            detail="Dataset not found"
        )

    return {
        "report": report_filename,
        "download_url": f"/report/{report_filename}"
    }


@router.get("/{report_name}")
def download_report(report_name: str):
    """Download a previously generated PDF report."""

    report_path = REPORT_DIR / report_name

    if not report_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Report not found"
        )

    return FileResponse(
        str(report_path),
        media_type="application/pdf",
        filename=report_name
    )
