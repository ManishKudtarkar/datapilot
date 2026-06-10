import { cn } from "@/lib/utils";
import { CheckCircle2, Loader2, Circle } from "lucide-react";

type Step = "schema" | "report" | "done";

const STEPS: { id: Step | "schema_done"; label: string; description: string }[] = [
  { id: "schema", label: "Schema Analysis", description: "Profiling dataset structure" },
  { id: "report", label: "Full Pipeline", description: "Cleaning · EDA · ML · Export" },
  { id: "done", label: "Report Ready", description: "PDF available for download" },
];

// Map page steps to step statuses
function getStatus(stepId: string, currentStep: Step): "done" | "active" | "pending" {
  const order: Step[] = ["schema", "report", "done"];
  const currentIdx = order.indexOf(currentStep);
  const stepIdx = order.indexOf(stepId as Step);
  if (stepIdx < currentIdx) return "done";
  if (stepIdx === currentIdx) return "active";
  return "pending";
}

export function StepProgress({ currentStep }: { currentStep: Step }) {
  return (
    <div className="flex items-start gap-0 w-full">
      {STEPS.map((step, i) => {
        const status = getStatus(step.id, currentStep);
        return (
          <div key={step.id} className="flex items-start flex-1 min-w-0">
            {/* Step item */}
            <div className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
              <div className="flex items-center w-full">
                {/* Connector line left */}
                <div
                  className={cn(
                    "flex-1 h-px transition-colors",
                    i === 0 ? "invisible" : status === "done" ? "bg-primary" : "bg-border"
                  )}
                />
                {/* Icon */}
                <div
                  className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors border",
                    status === "done" && "bg-primary border-primary text-primary-foreground",
                    status === "active" && "bg-background border-primary text-primary",
                    status === "pending" && "bg-background border-border text-muted-foreground"
                  )}
                >
                  {status === "done" && <CheckCircle2 className="w-4 h-4" />}
                  {status === "active" && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {status === "pending" && <Circle className="w-3.5 h-3.5" />}
                </div>
                {/* Connector line right */}
                <div
                  className={cn(
                    "flex-1 h-px transition-colors",
                    i === STEPS.length - 1 ? "invisible" : status === "done" ? "bg-primary" : "bg-border"
                  )}
                />
              </div>

              {/* Labels */}
              <div className="text-center px-1 min-w-0">
                <p
                  className={cn(
                    "text-xs font-medium leading-tight truncate",
                    status === "active" && "text-foreground",
                    status === "done" && "text-muted-foreground",
                    status === "pending" && "text-muted-foreground/60"
                  )}
                >
                  {step.label}
                </p>
                <p className="text-[10px] text-muted-foreground/60 leading-tight mt-0.5 hidden sm:block">
                  {step.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
