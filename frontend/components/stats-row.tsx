import { SchemaResult } from "@/lib/api";
import { Rows3, Columns3, AlertCircle, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ElementType;
  highlight?: "warn" | "error" | "ok";
}

function StatCard({ label, value, icon: Icon, highlight }: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 p-4 rounded-xl border",
        highlight === "error" && "border-destructive/40 bg-destructive/5",
        highlight === "warn" && "border-yellow-500/40 bg-yellow-500/5",
        highlight === "ok" && "border-border bg-muted/30",
        !highlight && "border-border bg-muted/30"
      )}
    >
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
      <p
        className={cn(
          "text-2xl font-bold tabular-nums",
          highlight === "error" && "text-destructive",
          highlight === "warn" && "text-yellow-600 dark:text-yellow-400",
          !highlight && "text-foreground"
        )}
      >
        {typeof value === "number" ? value.toLocaleString() : value}
      </p>
    </div>
  );
}

export function StatsRow({ schema }: { schema: SchemaResult }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard label="Rows" value={schema.rows} icon={Rows3} />
      <StatCard label="Columns" value={schema.columns} icon={Columns3} />
      <StatCard
        label="Missing Values"
        value={schema.missing_values}
        icon={AlertCircle}
        highlight={schema.missing_values > 0 ? "warn" : "ok"}
      />
      <StatCard
        label="Duplicates"
        value={schema.duplicates}
        icon={Copy}
        highlight={schema.duplicates > 0 ? "error" : "ok"}
      />
    </div>
  );
}
