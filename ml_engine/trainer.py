import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

from ml_engine.selector import ModelSelector


class ModelTrainer:
    """
    Trains models returned by ModelSelector and stores fitted instances.
    """

    def __init__(self):
        self.fitted_models: dict = {}
        self.X_test = None
        self.y_test = None
        self.task: str = ""
        self.feature_names: list = []

    def prepare_data(
        self,
        df: pd.DataFrame,
        target_column: str | None = None
    ):
        """
        Encode categorical columns and split into train/test sets.
        Returns (X_train, X_test, y_train, y_test) or (X,) for clustering.
        """
        df = df.copy()

        # Drop columns that are entirely NaN after cleaning
        df = df.dropna(axis=1, how="all")

        if target_column and target_column in df.columns:
            X = df.drop(columns=[target_column])
            y = df[target_column]
        else:
            X = df
            y = None

        # Encode categorical features
        for col in X.select_dtypes(include="object").columns:
            le = LabelEncoder()
            X[col] = le.fit_transform(X[col].astype(str))

        self.feature_names = X.columns.tolist()

        if y is not None:
            if y.dtype == "object":
                le = LabelEncoder()
                y = pd.Series(le.fit_transform(y.astype(str)), name=target_column)

            return train_test_split(X, y, test_size=0.2, random_state=42)

        return X, None, None, None

    def train(
        self,
        df: pd.DataFrame,
        target_column: str | None = None
    ) -> dict:
        """
        Run model selection, training, and return fitted models dict.
        """
        self.task = ModelSelector.detect_task(df, target_column)
        models = ModelSelector.get_models(self.task)

        X_train, X_test, y_train, y_test = self.prepare_data(df, target_column)

        self.X_test = X_test
        self.y_test = y_test

        for name, model in models.items():
            if self.task == "clustering":
                model.fit(X_train)
            else:
                model.fit(X_train, y_train)
            self.fitted_models[name] = model

        return self.fitted_models
