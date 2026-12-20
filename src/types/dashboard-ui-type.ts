import { DashboardRole } from "./dashboard-api-type";
import { HttpMethod } from "./upload-type";

export type MetricCardProps = {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  trend?: string | number;
  trendPercent?: number;
  periodLabel?: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export type DashboardStatsProps = {
  stats: MetricCardProps[];
  gap?: string;
};

export type Activity = {
  id: string;
  image?: string;
  actor: string;
  action: string;
  target: string;
  time: string;
};

export type TeamMember = {
  memberId: string;
  fullName: string;
  email: string;
  avatarUrl: string;
  role: DashboardRole;
};

export type TeamMembersCardProps = {
  members: TeamMember[];
  role: DashboardRole | null;
  uuid: string;
};

export type BreakingVsNonBreaking = {
  breaking: number;
  nonBreaking: number;
  total: number;
  breakingPercentage: number;
  nonBreakingPercentage: number;
};


export type ApiTimelineStatus = "BREAKING" | "NON_BREAKING" | "INITIAL";

export type TimelineItem = {
  id: string;
  date: string;
  status: ApiTimelineStatus;
  version: string;
  summary: string;
  added?: number;
  removed?: number;
  updated?: number;
  author: string;
  reviewer?: string;
  timeAgo: string;
}

export type ApiTimeLineCardProps = {
  item: TimelineItem;
};

export type APIEvolutionTimeLineProps = {
  items: TimelineItem[];
};

export type ActivityAction =
  | "created"
  | "updated"
  | "deleted"
  | "published"
  | "invited"
  | "accepted"
  | "rejected"
  | "removed"
  | "restored"
  | "approved"
  | "commented"
  | "left";

export type RecentActivity = {
  activityLogId: string;
  userId: string;
  actorName: string;
  avatarUrl?: string | null;
  action: ActivityAction;
  entityType: string;
  metadata: string;
  createdAt: string;
};

export type PaginatedRecentActivity = {
  content: RecentActivity[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
};

export type RecentActivityCardProps = {
  activities: RecentActivity[];
  viewAll: string;
};

export type LatestApiVersionCardProps = {
  uuid: string;
  comparisonId: string | null;
  emptyStateAction: {
    href: string;
    label: "Compare Versions" | "Upload API";
  } | null;
  versionFrom: string;
  versionTo: string;
  breakingCount: number;
  nonBreakingCount: number;
  totalChanges: number;
  changes: {
    id: string;
    method: HttpMethod;
    endpoint: string;
    changeType: string;
    status: "breaking" | "non_breaking";
  }[];
};
