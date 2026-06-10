"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  analyzeDataset,
  generateReport,
  getReportDownloadUrl,
  SchemaResult,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { StatsRow } from "@/components/stats-row";
import { ColumnSection } from "@/components/column-section";
import { StepProgress } from "@/components/step-progress";
import {
  BrainCircuit,
  ArrowLeft,
  Download,
  RefreshCw,
  FileText,
  CheckCircle2,
} from "lucide-react";

type Step = "schema" | "report" | "done";

export default function AnalyzePage() {
  const { datasetId } = useParams<{ datasetId: string }>();
  const router = useRouter();

  const [step, setStep] = useState<Step>("schema");
  const [schema, setSchema] = useState<SchemaResult | null>(null);
  const [reportName, setReportName] = useState<string | null>(null);
  const [schemaLoading, setSchemaLoading] = useState(true);
  const [reportLoading, setReportLoading] = useState(false);
  const [schemaError, setSchemaError] = useState(false);

  // Auto-run schema analysis on mount
  useEffect(() => {
    if (!datasetId) return;
    runAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [datasetId]);

  const runAnalysis = async () => {
    setSchemaLoading(true);
    setSchemaError(false);
    setStep("schema");
    try {
      const result = await analyzeDataset(datasetId);
      setSchema(result);
    } catch {
      setSchemaError(true);
      toast.error("Analysis failed. Make sure the backend is running.");
    } finally {
      setSchemaLoading(false);
    }
  };

  const handleGenerateReport = async () => {
    setReportLoading(true);
    setStep("report");
    const toastId = toast.loading("Running full pipeline & generating PDF…");
    try {
      const { report } = await generateReport(datasetId);
      setReportName(report);
      setStep("done");
      toast.success("Report ready!", { id: toastId });
    } catch {
      toast.error("Report generation failed.", { id: toastId });
      setStep("schema");
    } finally {
      setReportLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur border-b border-border/60 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">DataPilot AI</span>
          </div>
        </div>
        <div className="text-xs text-muted-foreground font-mono bg-muted px-2.5 py-1 rounded-md truncate max-w-[240px]">
          {datasetId}
        </div>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-10 space-y-8">
        {/* Step Progress */}
        <StepProgress currentStep={step} />

        {/* Schema Section */}
        <section className="rounded-2xl border border-border bg-card p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">Dataset Overview</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Schema analysis · data quality check
              </p>
            </div>
            {!schemaLoading && !schemaError && (
              <button
                onClick={runAnalysis}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Re-run analysis"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}
          </div>

          {schemaLoading && <SkeletonStats />}

          {schemaError && !schemaLoading && (
            <div className="text-center py-8">
              <p className="text-sm text-destructive mb-3">
                Could not load analysis results.
              </p>
              <Button variant="outline" size="sm" onClick={runAnalysis}>
                <RefreshCw className="w-3.5 h-3.5 mr-1" /> Retry
              </Button>
            </div>
          )}

          {schema && !schemaLoading && (
            <>
              <StatsRow schema={schema} />
              <ColumnSection schema={schema} />
            </>
          )}
        </section>

        {/* Report Section */}
        <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-foreground">Full Pipeline & Report</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Runs cleaning → EDA → feature engineering → model training → PDF export
            </p>
          </div>

          {step === "done" && reportName ? (
            <div className="flex flex-col items-center gap-4 py-6">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-primary" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground">Report Generated</p>
                <p className="text-xs text-muted-foreground mt-1">{reportName}</p>
              </div>
              <a
                href={getReportDownloadUrl(reportName)}
                target="_blank"
                rel="noopener noreferrer"
                download
              >
                <Button className="gap-2">
                  <Download className="w-4 h-4" />
                  Download PDF Report
                </Button>
              </a>
            </div>
          ) : (
            <Button
              className="w-full h-11 text-sm font-semibold gap-2"
              onClick={handleGenerateReport}
              disabled={!schema || reportLoading || schemaLoading}
            >
              {reportLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Running pipeline…
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  Generate Report
                </>
              )}
            </Button>
          )}
        </section>

        {/* Dataset ID copy */}
        <p className="text-center text-xs text-muted-foreground">
          Dataset ID:{" "}
          <button
            onClick={() => {
              navigator.clipboard.writeText(datasetId);
              toast.success("Copied to clipboard");
            }}
            className="font-mono hover:text-foreground transition-colors underline underline-offset-2"
          >
            {datasetId}
          </button>
        </p>
      </main>
    </div>
  );
}

function SkeletonStats() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-20 rounded-xl bg-muted" />
        ))}
      </div>
      <div className="h-24 rounded-xl bg-muted" />
    </div>
  );
}
