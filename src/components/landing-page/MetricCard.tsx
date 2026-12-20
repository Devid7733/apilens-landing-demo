import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { MetricCardProps } from "@/types/dashboard-ui-type";

const sizeStyles = {
  sm: {
    card: "h-[106px] w-full",
    content: "p-2",
    title: "text-[10px]",
    value: "text-[12px]",
    icon: "[&_svg]:size-7",
    trend: "size-9",
    trendText: "text-[9px]",
    row: "min-h-9",
    label: "bottom-2 right-2 px-1.5 py-0.5 text-[9px]",
  },
  md: {
  card: "h-47 w-full min-w-0",
  content: "px-8 py-4",
  title: "text-text",
  value: "text-xl",
  icon: "[&_svg]:size-10",
  trend: "size-16",
  trendText: "text-sm",
  row: "min-h-16",
  label: "bottom-7 right-10 px-2 py-1 text-description",
},
  lg: {
    card: "h-60",
    content: "p-8",
    title: "text-base",
    value: "text-4xl",
    icon: "text-3xl",
    trend: "size-20",
    trendText: "text-sm",
    row: "min-h-20",
    label: "bottom-8 right-20 px-6 py-2 text-sm",
  },
};

const circumference = 138;

export function MetricCard({
  title,
  value,
  icon,
  trend,
  trendPercent,
  periodLabel,
  color = "#10B981",
  size = "md",
  className,
}: MetricCardProps) {
  const styles = sizeStyles[size];

  const finalOffset =
    trendPercent !== undefined
      ? circumference * (1 - Math.min(100, Math.max(0, trendPercent)) / 100)
      : 0;

  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-xl border border-stroke bg-card",
        styles.card,
        className,
      )}
    >
      <CardContent className={cn("relative z-10 h-full", styles.content)}>
        <div className={cn("flex items-center justify-between", styles.row)}>
          <div
            className={cn(
              "shrink-0",
              size === "sm"
                ? "[&_svg]:size-7"
                : size === "lg"
                  ? "[&_svg]:size-12"
                  : "[&_svg]:size-10",
            )}
          >
            {icon}
          </div>

          {trend !== undefined && (
            <div className={cn("relative shrink-0", styles.trend)}>
              <svg className="size-full -rotate-90" viewBox="0 0 56 56">
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  className="text-muted"
                />

                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke={color}
                  strokeWidth="5"
                  strokeDasharray={circumference}
                  strokeLinecap="round"
                  className="animate-draw-circle"
                  style={{ "--circle-final-offset": String(finalOffset) } as React.CSSProperties}
                />
              </svg>

              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center font-semibold text-foreground",
                  styles.trendText,
                )}
              >
                {`+${trend}`}
              </span>
            </div>
          )}
        </div>

        <div className={size === "sm" ? "mt-2" : "mt-4"}>
          <p className={cn("text-text-color", styles.title)}>{title}</p>

          <h2
            className={cn(
              "mt-4 tracking-tight font-semibold text-xl text-text-color",
              styles.value,
            )}
          >
            {value}
          </h2>
        </div>

        {periodLabel && (
          <div
            className={cn(
              "absolute rounded-full border font-medium border-current/20  bg-current/10 ",
              styles.label,
            )}
            style={{ color }}
          >
            {periodLabel}
          </div>
        )}
      </CardContent>

      <div className="pointer-events-none absolute -right-px top-1/2 -translate-y-1/2">
        <svg
          width="25"
          height="111"
          viewBox="0 0 25 111"
          xmlns="http://www.w3.org/2000/svg"
          className={cn(
            size === "sm"
              ? "h-16 w-3"
              : size === "lg"
                ? "h-32 w-7"
                : "h-28 w-6",
          )}
        >
          <path
            d="M0 36.6941C0 21.1305 24 17.4112 24 1.84749C24 -18.2565 24.8451 132.88 23.3239 108.285C23.1925 106.16 22.9927 104.382 22.7301 102.911C20.0173 87.7073 0 93.529 0 78.0855V36.6941Z"
            fill={color}
          />
        </svg>
      </div>
    </Card>
  );
}
