"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UploadZone } from "@/components/upload-zone";
import { Button } from "@/components/ui/button";
import { uploadDataset } from "@/lib/api";
import { BrainCircuit, BarChart3, FileCheck2, Zap, ArrowRight } from "lucide-react";

const FEATURES = [
  {
    icon: FileCheck2,
    title: "Smart Data Cleaning",
    desc: "Automated missing value imputation, duplicate removal, and type correction.",
  },
  {
    icon: BarChart3,
    title: "Exploratory Analysis",
    desc: "Correlation heatmaps, distribution charts, and statistical summaries.",
  },
  {
    icon: BrainCircuit,
    title: "AutoML",
    desc: "Random Forest, XGBoost, LightGBM — best model selected automatically.",
  },
  {
    icon: Zap,
    title: "AI Insights & Reports",
    desc: "LLM-generated business insights exported as professional PDF reports.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    const toastId = toast.loading("Uploading dataset…");
    try {
      const { dataset_id } = await uploadDataset(file);
      toast.success("Upload complete!", { id: toastId });
      router.push(`/analyze/${dataset_id}`);
    } catch {
      toast.error("Upload failed. Is the backend running?", { id: toastId });
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Nav */}
      <header className="border-b border-border/60 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BrainCircuit className="w-6 h-6 text-primary" />
          <span className="font-semibold text-base tracking-tight">DataPilot AI</span>
        </div>
        <span className="text-xs text-muted-foreground border border-border rounded-full px-3 py-1">
          v1.0 · Beta
        </span>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20">
        {/* Hero */}
        <div className="text-center mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium bg-primary/8 text-primary border border-primary/20 rounded-full px-3 py-1 mb-6">
            <Zap className="w-3 h-3" />
            Autonomous Multi-Agent Data Science
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4 leading-tight">
            Turn raw data into
            <br />
            <span className="text-primary">actionable insights</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Upload a CSV or Excel file. DataPilot&apos;s AI agents automatically clean,
            analyse, train models, and generate a PDF report — no code required.
          </p>
        </div>

        {/* Upload Card */}
        <div className="w-full max-w-xl bg-card border border-border rounded-2xl p-6 shadow-sm">
          <UploadZone onFileSelect={setFile} isUploading={uploading} />
          <Button
            className="w-full mt-4 h-11 text-sm font-semibold"
            disabled={!file || uploading}
            onClick={handleUpload}
          >
            {uploading ? "Uploading…" : "Analyse Dataset"}
            {!uploading && <ArrowRight className="w-4 h-4 ml-1" />}
          </Button>
        </div>

        {/* Feature Pills */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex gap-3 p-4 rounded-xl border border-border bg-card hover:bg-muted/30 transition-colors"
            >
              <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-border/60 text-center text-xs text-muted-foreground py-6">
        Built by{" "}
        <a
          href="https://www.linkedin.com/in/manish-kudtarkar/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground hover:underline"
        >
          Manish Kudtarkar
        </a>{" "}
        · DataPilot AI © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
