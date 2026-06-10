from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import (
    getSampleStyleSheet
)


class ReportAgent:

    def generate(
        self,
        report_path,
        summary
    ):

        doc = SimpleDocTemplate(report_path)

        styles = getSampleStyleSheet()

        content = []

        content.append(
            Paragraph(
                "DataPilot AI Report",
                styles["Title"]
            )
        )

        content.append(Spacer(1, 12))

        content.append(
            Paragraph(
                str(summary),
                styles["BodyText"]
            )
        )

        doc.build(content)

        return report_path