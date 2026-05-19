import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean; // left border accent
}

export function Card({ children, className, accent = false }: CardProps) {
  return (
    <div
      className={cn(
        "bg-surface border border-border rounded-xl relative overflow-hidden",
        accent && "border-l-accent border-l-2",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("px-4 pt-4 pb-2 flex items-center justify-between", className)}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-[9px] tracking-[2px] text-text-muted font-mono", className)}>
      {children}
    </p>
  );
}

export function CardContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("px-4 pb-4", className)}>
      {children}
    </div>
  );
}
