from pathlib import Path


class FileService:

    @staticmethod
    def get_dataset_file(
        dataset_id: str
    ):

        files = list(
            Path("uploads").glob(
                f"{dataset_id}.*"
            )
        )

        if not files:
            return None

        return files[0]