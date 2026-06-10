import pandas as pd


class ModelSelector:
    """
    Determines the appropriate ML task type
    (classification, regression, or clustering)
    based on the target column's characteristics.
    """

    @staticmethod
    def detect_task(df: pd.DataFrame, target_column: str) -> str:
        """
        Returns 'classification', 'regression', or 'clustering'.
        Returns 'clustering' when no target column is provided.
        """
        if not target_column or target_column not in df.columns:
            return "clustering"

        target = df[target_column]

        # Categorical or low-cardinality integer → classification
        if target.dtype == "object" or target.nunique() <= 10:
            return "classification"

        return "regression"

    @staticmethod
    def get_models(task: str) -> dict:
        """Return a dict of {model_name: model_instance} for the given task."""
        from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
        from sklearn.linear_model import LogisticRegression, LinearRegression
        from xgboost import XGBClassifier, XGBRegressor
        from sklearn.cluster import KMeans

        if task == "classification":
            return {
                "RandomForest": RandomForestClassifier(random_state=42),
                "XGBoost": XGBClassifier(
                    random_state=42,
                    eval_metric="logloss",
                    use_label_encoder=False
                ),
                "LogisticRegression": LogisticRegression(
                    max_iter=1000,
                    random_state=42
                ),
            }

        if task == "regression":
            return {
                "RandomForest": RandomForestRegressor(random_state=42),
                "XGBoost": XGBRegressor(random_state=42),
                "LinearRegression": LinearRegression(),
            }

        # clustering
        return {
            "KMeans": KMeans(n_clusters=3, random_state=42, n_init="auto"),
        }
