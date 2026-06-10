import { SchemaResult } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Hash, Type, Calendar } from "lucide-react";

type ColumnKind = "numeric" | "categorical" | "datetime";

interface BadgeProps {
  name: string;
  kind: ColumnKind;
}

const KIND_CONFIG: Record<ColumnKind, { label: string; icon: React.ElementType; cls: string }> = {
  numeric: {
    label: "numeric",
    icon: Hash,
    cls: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
  },
  categorical: {
    label: "categorical",
    icon: Type,
    cls: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20",
  },
  datetime: {
    label: "datetime",
    icon: Calendar,
    cls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
  },
};

function ColumnBadge({ name, kind }: BadgeProps) {
  const { icon: Icon, cls } = KIND_CONFIG[kind];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md border",
        cls
      )}
    >
      <Icon className="w-3 h-3" />
      {name}
    </span>
  );
}

function ColumnGroup({
  title,
  columns,
  kind,
}: {
  title: string;
  columns: string[];
  kind: ColumnKind;
}) {
  if (columns.length === 0) return null;
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        {title} ({columns.length})
      </p>
      <div className="flex flex-wrap gap-1.5">
        {columns.map((col) => (
          <ColumnBadge key={col} name={col} kind={kind} />
        ))}
      </div>
    </div>
  );
}

export function ColumnSection({ schema }: { schema: SchemaResult }) {
  return (
    <div className="space-y-4 pt-1">
      <ColumnGroup
        title="Numeric Columns"
        columns={schema.numeric_columns}
        kind="numeric"
      />
      <ColumnGroup
        title="Categorical Columns"
        columns={schema.categorical_columns}
        kind="categorical"
      />
      <ColumnGroup
        title="Datetime Columns"
        columns={schema.datetime_columns}
        kind="datetime"
      />
    </div>
  );
}
