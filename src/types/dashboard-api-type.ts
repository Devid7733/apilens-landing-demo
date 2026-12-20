export type DashboardRole = "owner" | "reviewer" | "contributor";
export type DashboardStatItem = {
  value: number | string;
  monthlyDelta: number;
};
export type DashboardStatsResponse = {
  role: DashboardRole;
  apiVersions: DashboardStatItem;
  apiChanges: DashboardStatItem;
  breakingChanges: DashboardStatItem;
  totalMembers: DashboardStatItem;
  pendingReview: string;
  myReviews: DashboardStatItem;
  approvedReviews: DashboardStatItem;
  myLatestReview: string;
  mySubmissions: DashboardStatItem;
  approvedSubmissions: DashboardStatItem;
  submissionStatus: string;
  myLatestSubmission: string;
};

export type HttpMethod =
  | "get"
  | "post"
  | "put"
  | "patch"
  | "delete"
  | "head"
  | "options";

export type ChangeCategory = "breaking" | "non_breaking";

export type ApiChangeItem = {
  changeId: string;
  path: string;
  changeType: string;
  category: ChangeCategory;
};

export type LatestApiResponse = {
  comparisonId: string | null;
  currentVersionId: string | null;
  currentVersionName: string | null;
  previousVersionId: string | null;
  previousVersionName: string | null;
  totalChanges: number;
  breakingChanges: number;
  nonBreakingChanges: number;
  changes: ApiChangeItem[];
}

export type ApiTimelineItemResponse = {
  comparisonId: string;
  versionId: string;
  versionName: string;
  previousVersionName: string;
  initial: boolean;
  summary: string | null;
  changeStatus: string;
  addedCount: number;
  removedCount: number;
  updatedCount: number;
  createdByName: string;
  reviewerName: string | null;
  approvedAt: string | null;
  createdAt: string;
};

export type ApiTimeLineResponse = {
  items: ApiTimelineItemResponse[];
};

