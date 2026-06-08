import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  hover = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <div
      className={cn(
        "glass rounded-2xl",
        hover &&
          "transition-all duration-300 hover:border-white/15 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(124,92,255,0.45)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div>
        <h3 className="font-display text-base font-semibold tracking-tight">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-0.5 text-sm text-fg-muted">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}
