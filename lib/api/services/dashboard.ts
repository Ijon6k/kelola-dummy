import { fetcher } from "../client";
import type {
  DomesticBreakdown,
  DomesticSummary,
  DomesticTrend,
  FacilityContributor,
  MonthlyWasteGeneration,
  Overview,
  SludgeDistribution,
  SludgeSummary,
  SludgeTrend,
} from "../types";

export const dashboardService = {
  getOverview: () => fetcher<Overview>("/waste-overview"),
  getMonthlyWasteGeneration: () =>
    fetcher<MonthlyWasteGeneration[]>("/monthlyWasteGeneration"),
  getFacilityContributors: () =>
    fetcher<{ data: FacilityContributor[] }>("/facilities/leaderboard"),

  getSludgeSummary: () => fetcher<SludgeSummary>("/sludgeSummary"),
  getSludgeTrends: () => fetcher<SludgeTrend[]>("/sludgeTrends"),
  getSludgeDistribution: () =>
    fetcher<SludgeDistribution[]>("/sludgeDistribution"),

  getDomesticSummary: () => fetcher<DomesticSummary>("/domesticSummary"),
  getDomesticTrends: () => fetcher<DomesticTrend[]>("/domesticTrends"),
  getDomesticBreakdown: () =>
    fetcher<DomesticBreakdown[]>("/domesticBreakdown"),
};
