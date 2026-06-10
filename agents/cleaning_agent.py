import pandas as pd


class CleaningAgent:

    def clean(self, df: pd.DataFrame):

        actions = []

        duplicate_count = df.duplicated().sum()

        if duplicate_count:
            df = df.drop_duplicates()

            actions.append(
                f"Removed {duplicate_count} duplicates"
            )

        for column in df.columns:

            if df[column].dtype == "object":

                if df[column].isna().sum() > 0:

                    mode_value = df[column].mode()[0]

                    df[column] = df[column].fillna(
                        mode_value
                    )

                    actions.append(
                        f"Filled missing values in {column}"
                    )

            else:

                if df[column].isna().sum() > 0:

                    median_value = df[column].median()

                    df[column] = df[column].fillna(
                        median_value
                    )

                    actions.append(
                        f"Median imputation for {column}"
                    )

        return df, actions