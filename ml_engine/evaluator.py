import pandas as pd
from sklearn.metrics import (
    accuracy_score,
    f1_score,
    mean_squared_error,
    r2_score,
)


class ModelEvaluator:
    """
    Evaluates fitted models against a held-out test set.
    """

    def evaluate(
        self,
        fitted_models: dict,
        X_test,
        y_test,
        task: str
    ) -> dict:
        """
        Returns a dict of {model_name: {metric: value, ...}}.
        Also marks which model is the best.
        """
        results = {}
        best_model_name = None
        best_score = -float("inf")

        for name, model in fitted_models.items():

            if task == "clustering":
                # Clustering has no ground-truth labels — report inertia
                score = float(model.inertia_)
                results[name] = {"inertia": round(score, 4)}
                # Lower inertia is better
                if best_model_name is None or score < best_score:
                    best_score = score
                    best_model_name = name

            elif task == "classification":
                preds = model.predict(X_test)
                acc = accuracy_score(y_test, preds)
                f1 = f1_score(y_test, preds, average="weighted", zero_division=0)
                results[name] = {
                    "accuracy": round(acc, 4),
                    "f1_score": round(f1, 4),
                }
                if acc > best_score:
                    best_score = acc
                    best_model_name = name

            else:  # regression
                preds = model.predict(X_test)
                mse = mean_squared_error(y_test, preds)
                r2 = r2_score(y_test, preds)
                results[name] = {
                    "mse": round(mse, 4),
                    "r2_score": round(r2, 4),
                }
                if r2 > best_score:
                    best_score = r2
                    best_model_name = name

        return {
            "task": task,
            "best_model": best_model_name,
            "models": results,
        }
