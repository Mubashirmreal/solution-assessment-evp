import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

export function ProgressIndicator({ currentStep, totalSteps = 5 }: ProgressIndicatorProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-primary-foreground" data-testid="logo-icon" />
            </div>
            <span className="text-sm font-medium text-muted-foreground" data-testid="text-platform-name">
              Edventure Assessment
            </span>
          </div>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSteps }, (_, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className={cn(
                    "progress-step w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300",
                    index + 1 <= currentStep
                      ? "bg-primary text-primary-foreground scale-110"
                      : "bg-muted text-muted-foreground"
                  )}
                  data-testid={`step-indicator-${index + 1}`}
                >
                  {index + 1}
                </div>
                {index < totalSteps - 1 && (
                  <div className="w-8 h-0.5 bg-border"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
