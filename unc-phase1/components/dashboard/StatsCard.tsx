import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

export function StatsCard({
  label,
  value,
  sub,
  icon: Icon,
  trend,
  className,
}: StatsCardProps) {
  return (
    <div
      className={cn(
        "bg-surface border border-border rounded-xl p-4 flex flex-col gap-2",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-[9px] tracking-[2px] text-text-muted font-mono">{label}</p>
        {Icon && <Icon size={13} className="text-text-muted" />}
      </div>

      <p className="font-mono text-2xl font-medium text-text-primary leading-none">
        {value}
      </p>

      {sub && (
        <p
          className={cn(
            "text-[10px] font-mono",
            trend === "up" && "text-success",
            trend === "down" && "text-danger",
            trend === "neutral" && "text-text-muted",
            !trend && "text-accent"
          )}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
