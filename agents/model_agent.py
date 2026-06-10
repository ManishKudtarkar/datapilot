from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

from sklearn.ensemble import (
    RandomForestClassifier
)

from xgboost import XGBClassifier


class ModelAgent:

    def train(
        self,
        df,
        target_column
    ):

        X = df.drop(columns=[target_column])

        y = df[target_column]

        X_train, X_test, y_train, y_test = (
            train_test_split(
                X,
                y,
                test_size=0.2,
                random_state=42
            )
        )

        models = {
            "RandomForest":
                RandomForestClassifier(),

            "XGBoost":
                XGBClassifier()
        }

        results = {}

        best_model = None
        best_score = 0

        for name, model in models.items():

            model.fit(X_train, y_train)

            predictions = model.predict(X_test)

            score = accuracy_score(
                y_test,
                predictions
            )

            results[name] = score

            if score > best_score:

                best_score = score
                best_model = name

        return {
            "best_model": best_model,
            "best_score": best_score,
            "results": results
        }