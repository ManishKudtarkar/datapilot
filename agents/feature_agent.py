import pandas as pd


class FeatureEngineeringAgent:

    def generate(self, df):

        generated_features = []

        for column in df.columns:

            if pd.api.types.is_datetime64_any_dtype(
                df[column]
            ):

                df[f"{column}_year"] = (
                    df[column].dt.year
                )

                df[f"{column}_month"] = (
                    df[column].dt.month
                )

                generated_features.extend([
                    f"{column}_year",
                    f"{column}_month"
                ])

        return df, generated_features