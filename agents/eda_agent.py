import os
import matplotlib.pyplot as plt
import seaborn as sns


class EDAAgent:

    def run(self, df, output_dir):

        os.makedirs(output_dir, exist_ok=True)

        summary = df.describe(include="all")

        correlation_file = None

        numeric_df = df.select_dtypes(include="number")

        if not numeric_df.empty:

            plt.figure(figsize=(10, 6))

            sns.heatmap(
                numeric_df.corr(),
                annot=True,
                cmap="coolwarm"
            )

            correlation_file = (
                f"{output_dir}/correlation.png"
            )

            plt.savefig(correlation_file)

            plt.close()

        return {
            "summary": summary.to_dict(),
            "correlation_image": correlation_file
        }