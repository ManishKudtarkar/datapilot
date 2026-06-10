import matplotlib.pyplot as plt


class VisualizationAgent:

    def feature_importance(
        self,
        model,
        feature_names,
        output_file
    ):

        importance = model.feature_importances_

        plt.figure(figsize=(10, 5))

        plt.barh(
            feature_names,
            importance
        )

        plt.tight_layout()

        plt.savefig(output_file)

        plt.close()

        return output_file