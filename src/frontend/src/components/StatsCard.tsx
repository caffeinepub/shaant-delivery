import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  colorClass: string;
  subLabel?: string;
}

export function StatsCard({
  icon: Icon,
  label,
  value,
  colorClass,
  subLabel,
}: StatsCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-3 flex flex-col items-center gap-1">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClass}`}
      >
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-lg font-bold font-display text-foreground leading-none">
        {value}
      </p>
      <p className="text-xs text-muted-foreground text-center leading-tight">
        {label}
      </p>
      {subLabel && (
        <p className="text-xs text-muted-foreground/70 text-center leading-tight">
          {subLabel}
        </p>
      )}
    </div>
  );
}

interface CompletionRateCardProps {
  total: number;
  completed: number;
  rate: number;
}

export function CompletionRateCard({
  total,
  completed,
  rate,
}: CompletionRateCardProps) {
  const clampedRate = Math.min(Math.max(rate, 0), 100);
  const rateColor =
    clampedRate >= 80
      ? "bg-primary"
      : clampedRate >= 50
        ? "bg-primary/60"
        : "bg-destructive";

  return (
    <div
      className="bg-card rounded-xl border border-border p-4 space-y-3"
      data-ocid="completion-rate-card"
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-foreground">
            Delivery Completion
          </p>
          <p className="text-xs text-muted-foreground">
            {completed} of {total} assigned deliveries completed
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold font-display text-primary leading-none">
            {clampedRate}%
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">rate</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div
          className="w-full bg-muted rounded-full h-2.5 overflow-hidden"
          aria-label={`Completion rate: ${clampedRate}%`}
        >
          <div
            className={`${rateColor} h-full rounded-full transition-all duration-700`}
            style={{ width: `${clampedRate}%` }}
          />
        </div>
        {/* Tick labels */}
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          <span>50</span>
          <span>100</span>
        </div>
      </div>

      {/* Legend row */}
      <div className="flex gap-4 pt-0.5">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-primary/20 border border-primary/40" />
          <span className="text-xs text-muted-foreground">
            Assigned: {total}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-primary/20 border border-primary/40" />
          <span className="text-xs text-muted-foreground">
            Completed: {completed}
          </span>
        </div>
      </div>
    </div>
  );
}
