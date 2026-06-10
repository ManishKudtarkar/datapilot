import uuid
from pathlib import Path

import pandas as pd

from agents.report_agent import ReportAgent
from agents.schema_agent import SchemaAgent
from agents.cleaning_agent import CleaningAgent
from agents.eda_agent import EDAAgent
from backend.services.file_service import FileService

REPORT_DIR = Path("reports/generated")
IMAGE_DIR = Path("reports/images")

REPORT_DIR.mkdir(parents=True, exist_ok=True)
IMAGE_DIR.mkdir(parents=True, exist_ok=True)


class ReportService:

    @staticmethod
    def generate_report(dataset_id: str) -> str | None:
        """
        Runs the full analysis pipeline for a dataset
        and generates a PDF report.

        Returns the report filename, or None if dataset not found.
        """
        dataset_file = FileService.get_dataset_file(dataset_id)

        if not dataset_file:
            return None

        # Load dataframe
        if dataset_file.suffix == ".csv":
            df = pd.read_csv(dataset_file)
        else:
            df = pd.read_excel(dataset_file)

        # Schema analysis
        schema_result = SchemaAgent().analyze(str(dataset_file))

        # Cleaning
        df_clean, cleaning_actions = CleaningAgent().clean(df)

        # EDA
        eda_output_dir = str(IMAGE_DIR / dataset_id)
        eda_result = EDAAgent().run(df_clean, eda_output_dir)

        # Build summary dict for report
        summary = {
            "dataset_id": dataset_id,
            "schema": schema_result,
            "cleaning_actions": cleaning_actions,
            "eda_summary": list(eda_result["summary"].keys()),
            "correlation_image": eda_result.get("correlation_image"),
        }

        # Generate PDF
        report_filename = f"{dataset_id}_report.pdf"
        report_path = str(REPORT_DIR / report_filename)

        ReportAgent().generate(report_path, summary)

        return report_filename
