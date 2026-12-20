import { cn } from "@/lib/utils";
import { MetricCard } from "./MetricCard";
import { DashboardStatsProps } from "@/types/dashboard-ui-type";

type Props = DashboardStatsProps & {
  loading?: boolean;
};

export function DashboardStats({
  stats,
  gap = "gap-3 md:gap-3 xl:gap-4",
  loading = false,
}: Props) {
  if (loading) {
    return (
      <div
        className={cn(
          "grid grid-cols-1 gap-3 border-stroke sm:grid-cols-2 md:gap-4 xl:grid-cols-4",
          gap,
        )}
      >
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-4",
        gap,
      )}
    >
      {stats.map((stat) => (
        <MetricCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          trend={stat.trend}
          periodLabel={stat.periodLabel}
          color={stat.color}
          size={stat.size}
          className={stat.className}
        />
      ))}
    </div>
  );
}
