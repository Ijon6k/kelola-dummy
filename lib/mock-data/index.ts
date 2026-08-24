import { wasteOverview, monthlyWasteGeneration } from "./overview";
import { activityLogs, verifications, sites, vendors } from "./activity-logs";
import { facilitiesList, facilitiesLeaderboard } from "./facilities";
import { sludgeSummary, sludgeTrends, sludgeDistribution } from "./sludge";
import { domesticSummary, domesticTrends, domesticBreakdown } from "./domestic";
import { inboxData, mobileNotifications } from "./notifications";
import { mobileHistories, mobileHistoryDetails } from "./history";
import { chatHistory } from "./chat";
import { DEMO_USERS, authenticateMockUser, createMockJwtToken } from "./users";

export * from "./overview";
export * from "./activity-logs";
export * from "./facilities";
export * from "./sludge";
export * from "./domestic";
export * from "./notifications";
export * from "./history";
export * from "./chat";
export * from "./users";

/**
 * Mock Database Root Aggregator
 */
export const mockDb = {
  "waste-overview": wasteOverview,
  monthlyWasteGeneration,
  activityLogs,
  verifications,
  sites,
  vendors,
  facilities: [
    { id: "leaderboard", data: facilitiesLeaderboard },
    ...facilitiesList,
  ],
  sludgeSummary,
  sludgeTrends,
  sludgeDistribution,
  domesticSummary,
  domesticTrends,
  domesticBreakdown,
  inboxData,
  mobileNotifications,
  mobileHistories,
  mobileHistoryDetails,
  chatHistory,
};
