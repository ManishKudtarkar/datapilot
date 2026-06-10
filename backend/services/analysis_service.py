from agents.schema_agent import SchemaAgent
from backend.services.file_service import FileService


class AnalysisService:

    @staticmethod
    def run_schema_analysis(dataset_id: str):

        dataset_file = FileService.get_dataset_file(dataset_id)

        if not dataset_file:
            return None

        return SchemaAgent().analyze(str(dataset_file))
