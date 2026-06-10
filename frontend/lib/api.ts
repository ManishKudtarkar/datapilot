import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  timeout: 120000, // 2 minutes — analysis can take time
});

// ─── Types ────────────────────────────────────────────────────────────────────

export interface UploadResponse {
  dataset_id: string;
  filename: string;
}

export interface SchemaResult {
  rows: number;
  columns: number;
  column_names: string[];
  numeric_columns: string[];
  categorical_columns: string[];
  datetime_columns: string[];
  missing_values: number;
  duplicates: number;
}

export interface ReportGenerateResponse {
  report: string;
  download_url: string;
}

// ─── API Functions ────────────────────────────────────────────────────────────

export async function uploadDataset(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post<UploadResponse>("/upload/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function analyzeDataset(datasetId: string): Promise<SchemaResult> {
  const { data } = await api.get<SchemaResult>(`/analysis/${datasetId}`);
  return data;
}

export async function generateReport(
  datasetId: string
): Promise<ReportGenerateResponse> {
  const { data } = await api.post<ReportGenerateResponse>(
    `/report/generate/${datasetId}`
  );
  return data;
}

export function getReportDownloadUrl(reportName: string): string {
  const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  return `${base}/report/${reportName}`;
}

export default api;
